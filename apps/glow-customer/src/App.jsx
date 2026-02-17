import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';

// Lazy loading pages
const Home = React.lazy(() => import('./pages/Home'));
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

import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-20 transition-colors duration-300">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-primary">Loading Glow-Shield...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scan" element={<Scanner />} />
            <Route path="/pantry" element={<Pantry />} />
            <Route path="/scheduler" element={<Scheduler />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/recycling" element={<Recycling />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/earn" element={<Earn />} />
            <Route path="/search" element={<Search />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Suspense>
        {/* <Navbar /> */}
        {/* Debug Overlay: Remove in production */}
        <div className="fixed top-0 left-0 bg-red-600 text-white text-[10px] p-1 z-[100] opacity-50 pointer-events-none">
          DEV MODE | {window.innerWidth}x{window.innerHeight}
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
