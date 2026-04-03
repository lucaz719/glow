import React, { Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import MobileNav from './components/layout/MobileNav';
import { ThemeProvider } from './context/ThemeContext';
import { MockDB } from './services/MockDB';
import Login from './pages/Login';

import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
// Lazy load secondary pages
const Profile = React.lazy(() => import('./pages/Profile'));
const Refills = React.lazy(() => import('./pages/Refills'));
const Analytics = React.lazy(() => import('./pages/Analytics'));
const Onboarding = React.lazy(() => import('./pages/Onboarding'));
const Vouchers = React.lazy(() => import('./pages/Vouchers'));
const Bookings = React.lazy(() => import('./pages/Bookings'));
const CustodyManagement = React.lazy(() => import('./pages/CustodyManagement'));
const StaffManagement = React.lazy(() => import('./pages/StaffManagement'));

function App() {
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const currentVendor = await MockDB.getCurrentVendor();
      if (currentVendor) setVendor(currentVendor);
      setLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogin = (v) => setVendor(v);
  const handleLogout = async () => {
    await MockDB.logout();
    setVendor(null);
  };

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-primary font-mono tracking-widest uppercase">Initializing System...</div>;

  if (!vendor) {
    return (
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="*" element={<Login onLogin={handleLogin} />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen w-full">
          <Sidebar onLogout={handleLogout} vendor={vendor} />

          <main className="md:ml-64 min-h-screen pb-32 md:pb-16 transition-all duration-300">
            <Suspense fallback={<div className="p-20 flex items-center justify-center text-primary font-mono tracking-widest">INITIALIZING SYSTEMS...</div>}>
              <Routes>
                <Route path="/" element={<Dashboard vendor={vendor} />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/profile" element={<Profile vendor={vendor} />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/vouchers" element={<Vouchers />} />
                <Route path="/bookings" element={<Bookings vendor={vendor} />} />
                <Route path="/refills" element={<Refills />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/custody" element={<CustodyManagement vendor={vendor} />} />
                <Route path="/staff" element={<StaffManagement vendor={vendor} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          <MobileNav />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

