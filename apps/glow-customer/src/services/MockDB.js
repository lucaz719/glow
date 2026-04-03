/**
 * MockDB - Hyper-Reliable Shared LocalStorage Backend
 * --------------------------------------------------
 * Focus: Centralized state via API server to fix cross-origin isolation.
 */

const DB_KEY = 'GLOW_SHIELD_V4';
const API_URL = 'http://localhost:3000/api/shared-db';

const getLocalDate = () => {
    return new Date().toLocaleDateString('en-CA');
};

export const MockDB = {
    // --- Core Database Operations ---
    getDB: async () => {
        try {
            const res = await fetch(API_URL);
            if (!res.ok) {
                console.warn(`Server returned ${res.status}. Falling back to LocalStorage.`);
                const raw = localStorage.getItem(DB_KEY);
                return raw ? JSON.parse(raw) : await MockDB.initDB(false);
            }
            const data = await res.json();
            // Critical: If server returns null/empty despite db existing locally, 
            // we should be careful. But for now, assume server is source of truth.
            if (!data || typeof data !== 'object') {
                const raw = localStorage.getItem(DB_KEY);
                return raw ? JSON.parse(raw) : await MockDB.initDB();
            }
            if (!data.users) data.users = {};
            if (!data.vendors) data.vendors = {};
            // Sync local storage with server data
            localStorage.setItem(DB_KEY, JSON.stringify(data));
            return data;
        } catch (e) {
            console.error("DB Fetch Error (Server might be down):", e);
            const raw = localStorage.getItem(DB_KEY);
            if (!raw) return await MockDB.initDB();
            try {
                return JSON.parse(raw);
            } catch (err) {
                return await MockDB.initDB();
            }
        }
    },

    saveDB: async (data) => {
        localStorage.setItem(DB_KEY, JSON.stringify(data));
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (!res.ok) {
                console.error(`Failed to sync with server: ${res.status}`);
            }
        } catch (e) {
            console.error("DB Sync Error (Server Offline): Data saved locally only.", e);
        }
        window.dispatchEvent(new Event('storage'));
    },

    nukeDB: async () => {
        ['GLOW_SHIELD_DB', 'GLOW_SHIELD_DB_v2', 'GLOW_SHIELD_V3', 'GLOW_SHIELD_V4', 'GLOW_USER_ID', 'GLOW_VENDOR_ID'].forEach(k => {
            localStorage.removeItem(k);
        });
        try {
            await fetch(API_URL, { method: 'DELETE' });
        } catch (e) { }
        window.location.reload();
    },

    initDB: async (force = true) => {
        if (!force) {
            const raw = localStorage.getItem(DB_KEY);
            if (raw) return JSON.parse(raw);
        }

        const initial = {
            products: {},
            users: {},
            vendors: {},
            vendorRequests: [],
            custodyRequests: [],
            notifications: {},
            bookings: [],
            services: {},
            staff: {},
            staffReviews: {}
        };
        await MockDB.saveDB(initial);
        return initial;
    },

    // --- User Management ---
    login: async (username, password) => {
        const db = await MockDB.getDB();
        const id = 'user_' + username.toLowerCase().replace(/[^a-z0-9]/g, '');

        const user = db.users[id];
        if (!user) throw new Error("User not found");
        if (user.password !== password) throw new Error("Incorrect password");

        localStorage.setItem('GLOW_USER_ID', id);
        return user;
    },

    registerUser: async (username, password) => {
        const db = await MockDB.getDB();
        const id = 'user_' + username.toLowerCase().replace(/[^a-z0-9]/g, '');

        if (db.users[id]) throw new Error("Username already taken");

        db.users[id] = {
            id,
            name: username,
            password: password,
            credits: 5000,
            pantry: [],
            challenges: [],
            joinedAt: new Date().toISOString()
        };

        await MockDB.saveDB(db);
        localStorage.setItem('GLOW_USER_ID', id);
        return db.users[id];
    },

    vendorLogin: async (name, password) => {
        const db = await MockDB.getDB();
        if (!db.vendors) db.vendors = {};

        const id = Object.keys(db.vendors).find(vid => db.vendors[vid].name === name);
        if (id) {
            const vendor = db.vendors[id];
            if (vendor.password && vendor.password !== password) throw new Error("Incorrect password");

            localStorage.setItem('GLOW_VENDOR_ID', id);
            return vendor;
        }
        throw new Error("Vendor not found");
    },

    getCurrentVendor: async () => {
        const id = localStorage.getItem('GLOW_VENDOR_ID');
        if (!id) return null;
        const db = await MockDB.getDB();
        return db.vendors[id] || null;
    },

    logout: async () => {
        localStorage.removeItem('GLOW_USER_ID');
        localStorage.removeItem('GLOW_VENDOR_ID');
    },

    getUser: async (id) => {
        const db = await MockDB.getDB();
        return db.users[id] || null;
    },

    getCurrentUser: async () => {
        const id = localStorage.getItem('GLOW_USER_ID');
        if (!id) return null;
        return await MockDB.getUser(id);
    },

    // --- Custody & Handoff ---
    getSalons: async () => {
        const db = await MockDB.getDB();
        return Object.values(db.vendors || {});
    },

    requestHandoff: async (userId, pantryItemId, vendorId) => {
        const db = await MockDB.getDB();
        const user = db.users[userId];
        const item = user.pantry.find(p => p.id === pantryItemId);

        if (!item) return { success: false, message: 'Item not found' };
        if (item.custodyStatus === 'Salon' || item.custodyStatus === 'Pending Handoff') {
            return { success: false, message: 'Item already in custody or pending' };
        }

        const request = {
            id: `req_${Date.now()}`,
            customerId: userId,
            customerName: user.name,
            vendorId: vendorId,
            vendorName: db.vendors[vendorId].name,
            pantryItemId: pantryItemId,
            itemName: item.name,
            status: 'PENDING',
            date: new Date().toISOString()
        };

        db.custodyRequests.push(request);
        item.custodyStatus = 'Pending Handoff';

        await MockDB.saveDB(db);
        return { success: true, message: 'Handoff request sent to parlor!' };
    },

    getPendingRequests: async (vendorId) => {
        const db = await MockDB.getDB();
        return db.custodyRequests.filter(r => r.vendorId === vendorId && r.status === 'PENDING');
    },

    handleCustodyRequest: async (requestId, action) => {
        const db = await MockDB.getDB();
        const reqIndex = db.custodyRequests.findIndex(r => r.id === requestId);
        if (reqIndex === -1) return { success: false, message: 'Request not found' };

        const request = db.custodyRequests[reqIndex];
        request.status = action === 'APPROVE' ? 'ACCEPTED' : 'REJECTED';

        const user = db.users[request.customerId];
        if (user) {
            const item = user.pantry.find(p => p.id === request.pantryItemId);
            if (item) {
                if (action === 'APPROVE') {
                    item.custodyStatus = 'Salon';
                    item.custodianId = request.vendorId;
                    item.depositedAt = new Date().toISOString();
                    await MockDB.addNotification(request.customerId, `Handoff confirmed: Your ${item.name} is now at ${request.vendorName}.`, 'HANDOFF_CONFIRMED', db);
                } else {
                    item.custodyStatus = 'Home';
                    await MockDB.addNotification(request.customerId, `Handoff rejected: ${request.vendorName} declined the custody of ${item.name}.`, 'HANDOFF_CONFIRMED', db);
                }
            }
        }

        await MockDB.saveDB(db);
        return { success: true };
    },

    // --- Notifications ---
    // Pass 'db' if modifying inside an already-fetched context to avoid overwrite race conditions
    addNotification: async (userId, message, type, optionalDb = null) => {
        let db = optionalDb;
        let shouldSave = false;
        if (!db) {
            db = await MockDB.getDB();
            shouldSave = true;
        }
        if (!db.notifications[userId]) db.notifications[userId] = [];
        db.notifications[userId].unshift({
            id: `notif_${Date.now()}_${Math.random()}`,
            message,
            type,
            date: new Date().toISOString(),
            isRead: false
        });
        // Limit to 20 notifications
        db.notifications[userId] = db.notifications[userId].slice(0, 20);
        if (shouldSave) await MockDB.saveDB(db);
    },

    getNotifications: async (userId) => {
        const db = await MockDB.getDB();
        return db.notifications[userId] || [];
    },

    markNotifRead: async (userId, notifId) => {
        const db = await MockDB.getDB();
        const notifs = db.notifications[userId] || [];
        const n = notifs.find(not => not.id === notifId);
        if (n) n.isRead = true;
        await MockDB.saveDB(db);
    },

    // --- Pantry & Marketplace ---
    purchaseItem: async (userId, itemId, quantity = 100, unit = 'ml') => {
        const db = await MockDB.getDB();
        const user = db.users[userId];
        const item = db.products[itemId];

        if (!user || !item) return { success: false, message: 'Purchase failed' };
        if (user.credits < (item.price || 1000)) return { success: false, message: 'Insufficient credits' };

        const requestedQty = Number(quantity);
        if (item.remainingStock !== undefined) {
            if (item.remainingStock < requestedQty) {
                return { success: false, message: `Insufficient stock. Only ${item.remainingStock}${unit} remaining.` };
            }
            item.remainingStock -= requestedQty;
        }

        const expiryDate = new Date();
        expiryDate.setMonth(expiryDate.getMonth() + 12);

        user.credits -= (item.price || 1000);
        user.pantry.push({
            id: `p_${Date.now()}`,
            productId: item.id,
            name: item.name,
            brand: item.brand || 'Glow',
            isGenuine: true,
            verifiedAt: new Date().toISOString(),
            image: item.image,
            totalQuantity: Number(quantity),
            initialQuantity: Number(quantity),
            unit: unit,
            expiryDate: expiryDate.toISOString().split('T')[0],
            custodyStatus: 'Home',
            custodianId: null
        });

        await MockDB.saveDB(db);
        return { success: true, message: 'Product added to pantry!' };
    },

    logVendorUsage: async (vendorId, userId, pantryItemId, usageAmount) => {
        const db = await MockDB.getDB();
        const user = db.users[userId];
        if (!user) return { success: false, message: 'User not found' };

        const item = user.pantry.find(p => p.id === pantryItemId);
        if (!item || item.custodianId !== vendorId) {
            return { success: false, message: 'Product not found in your custody' };
        }

        item.totalQuantity = Math.max(0, item.totalQuantity - Number(usageAmount));

        if (!user.transactions) user.transactions = [];
        user.transactions.unshift({
            id: `tx_${Date.now()}`,
            type: 'usage',
            amount: Number(usageAmount),
            description: `Salon Treatment: ${item.name}`,
            date: new Date().toISOString()
        });

        // Trigger expiry warning if low
        if (item.totalQuantity < item.initialQuantity * 0.1) {
            await MockDB.addNotification(userId, `Your ${item.name} is running very low! (${item.totalQuantity}${item.unit} left)`, 'EXPIRY', db);
        }

        await MockDB.saveDB(db);
        return { success: true, message: 'Usage logged successfully!', remaining: item.totalQuantity };
    },

    // --- Hyper-Reliable Challenges ---
    getActiveChallenges: async (userId) => {
        const db = await MockDB.getDB();
        const user = db.users[userId];
        if (!user || !user.challenges) return [];
        return user.challenges.filter(c => c.status === 'Active');
    },

    startChallenge: async (userId, product, reminderTime = '08:00', dailyUsage = 1) => {
        const db = await MockDB.getDB();
        const user = db.users[userId];
        if (!user) return { success: false, message: 'User not found' };
        if (!user.challenges) user.challenges = [];
        const prodId = product.productId || product.id;
        user.challenges = user.challenges.filter(c => c.productId !== prodId);

        const newChallenge = {
            id: `journey_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            productId: prodId,
            productName: product.name,
            startDate: getLocalDate(),
            reminderTime: reminderTime,
            dailyUsage: Number(dailyUsage),
            completedDays: [],
            status: 'Active',
            lastUpdated: new Date().toISOString()
        };

        user.challenges.push(newChallenge);
        await MockDB.saveDB(db);
        return { success: true, message: 'Day 1 is waiting!', challenge: newChallenge };
    },

    logChallengeDay: async (userId, challengeId, photoUrl) => {
        const db = await MockDB.getDB();
        const user = db.users[userId];
        if (!user) return { success: false, message: 'User not found' };

        const challenge = user.challenges.find(c => c.id === challengeId);
        if (!challenge) return { success: false, message: 'Journey not found' };

        const today = getLocalDate();
        const alreadyLogged = challenge.completedDays.some(d => d.date === today);
        if (alreadyLogged) return { success: false, message: 'Today is already logged!' };

        const pantryItem = user.pantry.find(p => p.productId === challenge.productId);
        if (pantryItem && pantryItem.totalQuantity !== undefined) {
            pantryItem.totalQuantity = Math.max(0, pantryItem.totalQuantity - (challenge.dailyUsage || 1));
        }

        challenge.completedDays.push({
            date: today,
            photoUrl: photoUrl || null,
            loggedAt: new Date().toISOString()
        });

        challenge.lastUpdated = new Date().toISOString();
        if (challenge.completedDays.length >= 30) {
            challenge.status = 'Completed';
            user.credits += 500;
            await MockDB.addNotification(userId, `Congratulations! You finished your 30-day journey with ${challenge.productName} and earned 500 credits!`, 'HANDOFF_CONFIRMED', db);
        }

        await MockDB.saveDB(db);
        return { success: true, message: 'Day Logged Successfully!', challenge };
    },

    scanProduct: async (userId, barcode) => {
        const db = await MockDB.getDB();
        const user = db.users[userId];
        if (!user) return { success: false, message: 'User not found' };

        const product = db.products[barcode] || Object.values(db.products).find(p => p.batchId === barcode);
        if (!product) return { success: false, message: 'Product not recognized.' };

        const expiryDate = new Date();
        expiryDate.setMonth(expiryDate.getMonth() + 12);

        const alreadyInPantry = user.pantry.some(p => p.productId === product.id);
        if (!alreadyInPantry) {
            user.pantry.push({
                id: `p_${Date.now()}`,
                productId: product.id,
                name: product.name,
                brand: product.brand,
                isGenuine: true,
                verifiedAt: new Date().toISOString(),
                image: product.image,
                totalQuantity: 50,
                initialQuantity: 50,
                unit: 'ml',
                expiryDate: expiryDate.toISOString().split('T')[0],
                custodyStatus: 'Home',
                custodianId: null
            });
            await MockDB.saveDB(db);
        }

        return { success: true, message: 'Genuine product verified!', product };
    },

    getProducts: async () => {
        const db = await MockDB.getDB();
        return Object.values(db.products || {});
    },

    mintProduct: async (productData) => {
        const db = await MockDB.getDB();
        const id = `p_${Date.now()}`;
        const newProduct = {
            id,
            ...productData,
            status: 'Active',
            scannedBy: []
        };
        db.products[id] = newProduct;
        await MockDB.saveDB(db);
        return { success: true, product: newProduct };
    },

    updateProduct: async (productId, updates) => {
        const db = await MockDB.getDB();
        if (!db.products[productId]) return { success: false, message: 'Product not found' };

        db.products[productId] = {
            ...db.products[productId],
            ...updates
        };

        await MockDB.saveDB(db);
        return { success: true, product: db.products[productId] };
    },

    deleteProduct: async (productId) => {
        const db = await MockDB.getDB();
        if (!db.products[productId]) return { success: false, message: 'Product not found' };

        delete db.products[productId];

        await MockDB.saveDB(db);
        return { success: true, message: 'Product deleted successfully' };
    },

    registerVendor: async (name, email, password, location = 'Pending Verification', type = 'Salon') => {
        try {
            const db = await MockDB.getDB();
            if (!db.vendorRequests) db.vendorRequests = [];

            const id = 'req_vendor_' + Date.now();
            const newRequest = { id, name, email, password, location, type, status: 'PENDING', date: new Date().toISOString() };
            db.vendorRequests.push(newRequest);
            await MockDB.saveDB(db);
            return { pending: true, message: "Registration request sent. Pending admin approval." };
        } catch (e) {
            console.error("Registration Error:", e);
            throw new Error("Initialization failed. DB write error.");
        }
    },

    updateVendorProfile: async (vendorId, updates) => {
        const db = await MockDB.getDB();
        if (!db.vendors[vendorId]) return { success: false, message: 'Vendor not found' };

        db.vendors[vendorId] = {
            ...db.vendors[vendorId],
            ...updates
        };

        // Update active vendor requests if email changes, etc.
        // For now, simple update is fine.
        await MockDB.saveDB(db);
        window.dispatchEvent(new Event('vendor_profile_updated'));
        return { success: true, vendor: db.vendors[vendorId] };
    },

    getVendorRequests: async () => {
        const db = await MockDB.getDB();
        return db.vendorRequests || [];
    },

    approveVendorRequest: async (requestId) => {
        const db = await MockDB.getDB();
        if (!db.vendorRequests) db.vendorRequests = [];
        if (!db.vendors) db.vendors = {};

        const reqIndex = db.vendorRequests.findIndex(r => r.id === requestId);
        if (reqIndex === -1) return { success: false, message: 'Request not found' };

        const request = db.vendorRequests[reqIndex];
        const newVendorId = 'vendor_' + Date.now();
        db.vendors[newVendorId] = {
            id: newVendorId,
            name: request.name,
            email: request.email,
            password: request.password,
            type: request.type,
            location: 'Pending Details',
            seats: 1
        };

        if (!db.staff) db.staff = {};
        db.staff[newVendorId] = [];

        db.vendorRequests.splice(reqIndex, 1);
        await MockDB.saveDB(db);
        return { success: true, message: 'Vendor approved' };
    },

    rejectVendorRequest: async (requestId) => {
        const db = await MockDB.getDB();
        if (!db.vendorRequests) return { success: false, message: 'Request not found' };

        const reqIndex = db.vendorRequests.findIndex(r => r.id === requestId);
        if (reqIndex === -1) return { success: false, message: 'Request not found' };

        db.vendorRequests.splice(reqIndex, 1);
        await MockDB.saveDB(db);
        return { success: true, message: 'Vendor rejected' };
    },

    // --- Services Management ---
    getVendorServices: async (vendorId) => {
        const db = await MockDB.getDB();
        if (!db.services) db.services = {};
        return db.services[vendorId] || [];
    },

    addVendorService: async (vendorId, serviceData) => {
        const db = await MockDB.getDB();
        if (!db.services) db.services = {};
        if (!db.services[vendorId]) db.services[vendorId] = [];

        const newService = {
            id: `service_${Date.now()}`,
            ...serviceData
        };

        db.services[vendorId].push(newService);
        await MockDB.saveDB(db);
        return { success: true, service: newService };
    },

    deleteVendorService: async (vendorId, serviceId) => {
        const db = await MockDB.getDB();
        if (!db.services || !db.services[vendorId]) return { success: false };

        db.services[vendorId] = db.services[vendorId].filter(s => s.id !== serviceId);
        await MockDB.saveDB(db);
        return { success: true };
    },

    // --- Staff Management ---
    getStaff: async (vendorId) => {
        const db = await MockDB.getDB();
        if (!db.staff) db.staff = {};
        const staffList = db.staff[vendorId] || [];

        // Enrich staff with ratings
        if (!db.staffReviews) db.staffReviews = {};
        return staffList.map(s => {
            const reviews = db.staffReviews[s.id] || [];
            const avgRating = reviews.length > 0
                ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
                : 0;
            return { ...s, rating: parseFloat(avgRating), reviewCount: reviews.length };
        });
    },

    addStaff: async (vendorId, staffData) => {
        const db = await MockDB.getDB();
        if (!db.staff) db.staff = {};
        if (!db.staff[vendorId]) db.staff[vendorId] = [];

        const newStaff = {
            id: `staff_${Date.now()}`,
            ...staffData,
            joinedAt: new Date().toISOString()
        };

        db.staff[vendorId].push(newStaff);
        await MockDB.saveDB(db);
        return { success: true, staff: newStaff };
    },

    updateStaff: async (vendorId, staffId, updates) => {
        const db = await MockDB.getDB();
        if (!db.staff || !db.staff[vendorId]) return { success: false };

        const index = db.staff[vendorId].findIndex(s => s.id === staffId);
        if (index === -1) return { success: false };

        db.staff[vendorId][index] = { ...db.staff[vendorId][index], ...updates };
        await MockDB.saveDB(db);
        return { success: true, staff: db.staff[vendorId][index] };
    },

    deleteStaff: async (vendorId, staffId) => {
        const db = await MockDB.getDB();
        if (!db.staff || !db.staff[vendorId]) return { success: false };

        db.staff[vendorId] = db.staff[vendorId].filter(s => s.id !== staffId);
        await MockDB.saveDB(db);
        return { success: true };
    },

    getStaffReviews: async (staffId) => {
        const db = await MockDB.getDB();
        if (!db.staffReviews) db.staffReviews = {};
        return db.staffReviews[staffId] || [];
    },

    addStaffReview: async (staffId, reviewData) => {
        const db = await MockDB.getDB();
        if (!db.staffReviews) db.staffReviews = {};
        if (!db.staffReviews[staffId]) db.staffReviews[staffId] = [];

        const newReview = {
            id: `rev_${Date.now()}`,
            ...reviewData,
            date: new Date().toISOString()
        };

        db.staffReviews[staffId].unshift(newReview);
        await MockDB.saveDB(db);
        return { success: true, review: newReview };
    },

    // --- Bookings Management ---
    requestBooking: async (bookingData) => {
        const db = await MockDB.getDB();
        if (!db.bookings) db.bookings = [];

        const newBooking = {
            id: `book_${Date.now()}`,
            ...bookingData,
            status: 'PENDING',
            createdAt: new Date().toISOString()
        };

        db.bookings.push(newBooking);

        // Add notification for vendor
        await MockDB.addNotification(bookingData.vendorId, `New booking request from ${bookingData.customerName} for ${bookingData.serviceName}`, 'NEW_BOOKING', db);

        await MockDB.saveDB(db);
        return { success: true, booking: newBooking };
    },

    handleBookingRequest: async (bookingId, action, staffId = null) => {
        const db = await MockDB.getDB();
        const booking = db.bookings.find(b => b.id === bookingId);
        if (!booking) return { success: false, message: 'Booking not found' };

        if (action === 'ACCEPT') {
            booking.status = 'ACCEPTED';
            if (staffId && (!booking.staffId || booking.staffName === 'Anyone')) {
                const staffList = db.staff[booking.vendorId] || [];
                const staff = staffList.find(s => s.id === staffId);
                if (staff) {
                    booking.staffId = staff.id;
                    booking.staffName = staff.name;
                }
            }
            await MockDB.addNotification(booking.customerId, `Your booking for ${booking.serviceName} at ${booking.vendorName} is accepted! Assigned Expert: ${booking.staffName || 'Staff'}. Time: ${booking.date} at ${booking.time}`, 'BOOKING_UPDATE', db);
        } else {
            booking.status = 'DENIED';
            await MockDB.addNotification(booking.customerId, `Your booking for ${booking.serviceName} at ${booking.vendorName} has been denied.`, 'BOOKING_UPDATE', db);
        }

        await MockDB.saveDB(db);
        return { success: true };
    },

    completeBooking: async (bookingId) => {
        const db = await MockDB.getDB();
        const booking = db.bookings.find(b => b.id === bookingId);
        if (!booking) return { success: false, message: 'Booking not found' };

        booking.status = 'COMPLETED';
        booking.completedAt = new Date().toISOString();

        if (booking.staffId && db.staff[booking.vendorId]) {
            const staff = db.staff[booking.vendorId].find(s => s.id === booking.staffId);
            if (staff) {
                const duration = (Number(booking.duration) || 60);
                staff.workedMinutes = (staff.workedMinutes || 0) + duration;

                // Track monthly working time
                const now = new Date();
                const yearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
                if (!staff.monthlyWorkedMinutes) staff.monthlyWorkedMinutes = {};
                staff.monthlyWorkedMinutes[yearMonth] = (staff.monthlyWorkedMinutes[yearMonth] || 0) + duration;

                // Track detailed service history
                if (!staff.serviceHistory) staff.serviceHistory = [];
                staff.serviceHistory.push({
                    bookingId: booking.id,
                    serviceName: booking.serviceName,
                    customerName: booking.customerName,
                    date: booking.date,
                    time: booking.time,
                    duration: duration,
                    completedAt: booking.completedAt
                });
            }
        }

        await MockDB.addNotification(booking.customerId, `Your ${booking.serviceName} appointment at ${booking.vendorName} has been marked as completed. Hope you loved it! ✨`, 'BOOKING_COMPLETED', db);
        await MockDB.saveDB(db);
        return { success: true };
    },

    cancelBooking: async (bookingId, cancelledBy) => {
        const db = await MockDB.getDB();
        const booking = db.bookings.find(b => b.id === bookingId);
        if (!booking) return { success: false, message: 'Booking not found' };

        booking.status = 'CANCELLED';
        booking.cancelledAt = new Date().toISOString();
        booking.cancelledBy = cancelledBy; // 'customer' or 'vendor'

        // Notify the other party
        if (cancelledBy === 'vendor') {
            await MockDB.addNotification(booking.customerId, `Your booking for ${booking.serviceName} at ${booking.vendorName} has been cancelled by the salon.`, 'BOOKING_CANCELLED', db);
        } else {
            await MockDB.addNotification(booking.vendorId, `${booking.customerName} has cancelled their booking for ${booking.serviceName}.`, 'BOOKING_CANCELLED', db);
        }

        await MockDB.saveDB(db);
        return { success: true };
    },

    getBookings: async (id, type) => {
        const db = await MockDB.getDB();
        if (!db.bookings) return [];
        if (type === 'vendor') {
            return db.bookings.filter(b => b.vendorId === id);
        } else {
            return db.bookings.filter(b => b.customerId === id);
        }
    },

    // Returns taken time slots for a vendor on a given date (both PENDING and ACCEPTED lock the slot)
    getBookedSlots: async (vendorId, date) => {
        const db = await MockDB.getDB();
        if (!db.bookings) return [];
        return db.bookings
            .filter(b => b.vendorId === vendorId && b.date === date && (b.status === 'ACCEPTED' || b.status === 'PENDING'))
            .map(b => b.time);
    },

    getStats: async () => {
        const db = await MockDB.getDB();
        let totalScans = 0;
        Object.values(db.users || {}).forEach(u => {
            if (u.pantry) totalScans += u.pantry.length;
        });

        return {
            totalScans: totalScans,
            totalMints: Object.keys(db.products || {}).length,
            productCount: Object.keys(db.products || {}).length,
            userCount: Object.keys(db.users || {}).length
        };
    }
};
