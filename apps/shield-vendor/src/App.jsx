import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import MobileNav from './components/layout/MobileNav';
import { ThemeProvider } from './context/ThemeContext';

// Lazy load pages
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Inventory = React.lazy(() => import('./pages/Inventory'));
const Refills = React.lazy(() => import('./pages/Refills'));
const Analytics = React.lazy(() => import('./pages/Analytics'));
const Onboarding = React.lazy(() => import('./pages/Onboarding'));
const Vouchers = React.lazy(() => import('./pages/Vouchers'));
const Bookings = React.lazy(() => import('./pages/Bookings'));

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-sans selection:bg-primary selection:text-white transition-colors duration-300">
          <Sidebar />

          <main className="flex-1 w-full pb-24 md:pb-0 md:ml-64">
            <Suspense fallback={<div className="p-20 flex items-center justify-center text-primary font-mono tracking-widest">INITIALIZING SYSTEMS...</div>}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/vouchers" element={<Vouchers />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/refills" element={<Refills />} />
                <Route path="/analytics" element={<Analytics />} />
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
