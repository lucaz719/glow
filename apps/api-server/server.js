const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

// --- Persistent DB helpers ---
function loadDB() {
    try {
        if (fs.existsSync(DB_FILE)) {
            const raw = fs.readFileSync(DB_FILE, 'utf-8');
            return JSON.parse(raw);
        }
    } catch (e) {
        console.error('Failed to load db.json, starting fresh:', e.message);
    }
    return {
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
}

function saveDB(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
        console.error('Failed to save db.json:', e.message);
    }
}

// Load persisted DB on startup
let sharedDbCache = loadDB();
if (sharedDbCache) {
    console.log('✅ Loaded existing database from db.json');
} else {
    console.log('ℹ️  No existing db.json found. Will initialize on first write.');
}

// --- Shared DB API ---
app.get('/api/shared-db', (req, res) => {
    res.json(sharedDbCache);
});

app.post('/api/shared-db', (req, res) => {
    sharedDbCache = req.body;
    saveDB(sharedDbCache);
    res.json({ success: true });
});

app.delete('/api/shared-db', (req, res) => {
    sharedDbCache = null;
    try { fs.unlinkSync(DB_FILE); } catch (e) { }
    res.json({ success: true });
});

// Root
app.get('/', (req, res) => {
    res.send('Glow-Shield API Server is Running. DB persistence: db.json');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`DB file: ${DB_FILE}`);
});
