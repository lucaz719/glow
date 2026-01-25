import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import MobileAdminNav from './components/layout/MobileAdminNav';
import { ThemeProvider } from './context/ThemeContext';

// Lazy load pages
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Moderation = React.lazy(() => import('./pages/Moderation'));
const Finance = React.lazy(() => import('./pages/Finance'));
const Forensics = React.lazy(() => import('./pages/Forensics'));
const Vendors = React.lazy(() => import('./pages/Vendors'));
const GeminiControl = React.lazy(() => import('./pages/GeminiControl'));

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-300">
          <MobileAdminNav />
          <Sidebar />
          <Suspense fallback={<div className="ml-64 p-8 text-gray-500 font-mono">INITIALIZING GOD MODE...</div>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/moderation" element={<Moderation />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/forensics" element={<Forensics />} />
              <Route path="/vendors" element={<Vendors />} />
              <Route path="/gemini" element={<GeminiControl />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
