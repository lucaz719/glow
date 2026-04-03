import React, { Suspense, useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { MockDB } from './services/MockDB';
import { Camera, X } from 'lucide-react';

// Lazy loading pages
import Login from './pages/Login';
import Home from './pages/Home';
// Lazy loading secondary pages
const Scanner = React.lazy(() => import('./pages/Scanner'));
const Pantry = React.lazy(() => import('./pages/Pantry'));
const Scheduler = React.lazy(() => import('./pages/Scheduler'));
const Challenges = React.lazy(() => import('./pages/Challenges'));
const Booking = React.lazy(() => import('./pages/Booking'));
const Onboarding = React.lazy(() => import('./pages/Onboarding'));
const Recycling = React.lazy(() => import('./pages/Recycling'));
const Wallet = React.lazy(() => import('./pages/Wallet'));
const Marketplace = React.lazy(() => import('./pages/Marketplace'));
const Earn = React.lazy(() => import('./pages/Earn'));
const Search = React.lazy(() => import('./pages/Search'));
const Notifications = React.lazy(() => import('./pages/Notifications'));
const Profile = React.lazy(() => import('./pages/Profile'));
const StaffProfile = React.lazy(() => import('./pages/StaffProfile'));
const MyBookings = React.lazy(() => import('./pages/MyBookings'));

function AppContent({ user, setUser, loading }) {
  const navigate = useNavigate();
  const notifiedRef = useRef(new Set());
  const [notification, setNotification] = useState(null);

  // Permission & Reminder Manager
  useEffect(() => {
    if (!user) return;

    // Request Notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }

    const checkReminders = async () => {
      const userData = await MockDB.getUser(user.id);
      if (!userData) return;

      const active = await MockDB.getActiveChallenges(user.id);
      const now = new Date();
      const todayString = now.toLocaleDateString('en-CA');

      // 1. Routine Reminders (10-minute window)
      active.forEach(c => {
        if (c.completedDays.some(d => d.date === todayString)) return;

        const [h, m] = c.reminderTime.split(':').map(Number);
        const reminderDate = new Date();
        reminderDate.setHours(h, m, 0, 0);

        const diffMs = reminderDate - now;
        const diffMins = Math.floor(diffMs / 60000);

        // Trigger if reminder is exactly 10 minutes away (9-11 min window)
        const notifyKey = `${c.id}-${todayString}`;
        if (diffMins >= 9 && diffMins <= 11 && !notifiedRef.current.has(notifyKey)) {
          const title = 'Selfie Reminder';
          const msg = `It's almost time for ${c.productName}! Take your Day ${c.completedDays.length + 1} selfie now.`;

          setNotification({
            id: c.id,
            title,
            message: msg,
            productName: c.productName
          });

          if ("Notification" in window && Notification.permission === "granted") {
            new Notification(title, {
              body: msg,
              icon: '/logo.png',
              tag: c.id
            });
          }
          notifiedRef.current.add(notifyKey);
        }
      });

      // 2. Low Stock Alerts
      if (userData.pantry) {
        userData.pantry.forEach(p => {
          const challenge = active.find(c => c.productId === p.productId);
          if (!challenge || p.totalQuantity === undefined) return;

          const daysLeft = Math.floor(p.totalQuantity / (challenge.dailyUsage || 1));
          const stockKey = `low-stock-${p.id}`;

          if (daysLeft < 3 && !notifiedRef.current.has(stockKey)) {
            const title = 'Low Stock Alert';
            const msg = `Your ${p.name} is running low (~${daysLeft} days left). Reorder soon!`;

            setNotification({
              id: p.id,
              title,
              message: msg,
              productName: p.name,
              type: 'stock'
            });

            if ("Notification" in window && Notification.permission === "granted") {
              new Notification(title, {
                body: msg,
                icon: '/logo.png',
                tag: p.id
              });
            }
            notifiedRef.current.add(stockKey);
          }
        });
      }

      // 3. Product Expiry Alerts (30-day window)
      if (userData.pantry) {
        userData.pantry.forEach(p => {
          if (!p.expiryDate) return;

          const expiry = new Date(p.expiryDate);
          const diffDays = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
          const expiryKey = `expiry-${p.id}`;

          if (diffDays >= 0 && diffDays < 30 && !notifiedRef.current.has(expiryKey)) {
            const title = 'Product Expiry Alert';
            const msg = `Your ${p.name} is expiring in ${diffDays} days! ${p.custodyStatus === 'Salon' ? 'Contact your salon for treatment.' : 'Plan its usage soon.'}`;

            setNotification({
              id: p.id,
              title,
              message: msg,
              productName: p.name,
              type: 'expiry',
              path: p.custodyStatus === 'Salon' ? '/notifications' : '/pantry'
            });

            if ("Notification" in window && Notification.permission === "granted") {
              new Notification(title, {
                body: msg,
                icon: '/logo.png',
                tag: p.id
              });
            }
            notifiedRef.current.add(expiryKey);
          }
        });
      }
    };

    const interval = setInterval(checkReminders, 15000); // Check faster (15s)
    return () => clearInterval(interval);
  }, [user]);

  if (loading) return <div className="min-h-screen bg-background-dark flex items-center justify-center text-primary">Loading...</div>;

  if (!user) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-background-dark"></div>}>
        <Login onLogin={setUser} />
      </Suspense>
    );
  }

  return (
    <div className="app-container">
      {notification && (
        <div className="fixed top-4 left-4 right-4 z-[1000] animate-in slide-in-from-top duration-500">
          <div className="bg-zinc-900 border border-primary/50 shadow-2xl shadow-primary/20 p-5 rounded-3xl flex items-center gap-4">
            <div className="size-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
              <Camera size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-black text-white text-sm tracking-tight">{notification.title}</h4>
              <p className="text-zinc-400 text-xs font-medium leading-tight mt-0.5">{notification.message}</p>
            </div>
            <button
              onClick={() => {
                const path = notification.path || `/challenges?action=camera&challengeId=${notification.id}`;
                setNotification(null);
                navigate(path);
              }}
              className="bg-primary text-white font-black text-xs px-5 py-3 rounded-2xl active:scale-95 shadow-lg shadow-primary/20"
            >
              {notification.type === 'expiry' || notification.type === 'stock' ? 'VIEW DETAILS' : 'OPEN CAMERA'}
            </button>
            <button onClick={() => setNotification(null)} className="text-zinc-600 p-2">
              <X size={20} />
            </button>
          </div>
        </div>
      )}
      <Suspense fallback={<div className="flex h-screen items-center justify-center text-primary font-bold">Glow Shield Loading...</div>}>
        <Routes>
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/" element={<Home user={user} />} />
          <Route path="/scan" element={<Scanner user={user} />} />
          <Route path="/pantry" element={<Pantry user={user} />} />
          <Route path="/scheduler" element={<Scheduler user={user} />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/challenges" element={<Challenges user={user} />} />
          <Route path="/booking" element={<Booking user={user} />} />
          <Route path="/recycling" element={<Recycling />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/earn" element={<Earn />} />
          <Route path="/search" element={<Search />} />
          <Route path="/notifications" element={<Notifications user={user} />} />
          <Route path="/staff/:staffId" element={<StaffProfile user={user} />} />
          <Route path="/my-bookings" element={<MyBookings user={user} />} />
          <Route path="/profile" element={<Profile user={user} onLogout={() => { setUser(null); MockDB.logout(); }} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <div className="fixed top-0 left-0 bg-red-600 text-white text-[10px] p-1 z-[100] opacity-50 pointer-events-none">
        DEV MODE | {window.innerWidth}x{window.innerHeight}
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const currentUser = await MockDB.getCurrentUser();
      if (currentUser) setUser(currentUser);
      setLoading(false);
    };
    checkSession();
  }, []);

  return (
    <BrowserRouter>
      <AppContent user={user} setUser={setUser} loading={loading} />
    </BrowserRouter>
  );
}

export default App;
