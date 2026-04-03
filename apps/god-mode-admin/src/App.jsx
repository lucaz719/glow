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
        <div className="min-h-screen">
          <MobileAdminNav />
          <Sidebar />

          <main className="md:ml-72 min-h-screen pb-24 transition-all duration-300">
            <Suspense fallback={<div className="p-20 flex items-center justify-center text-primary font-mono tracking-widest">INITIALIZING GOD MODE...</div>}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/moderation" element={<Moderation />} />
                <Route path="/finance" element={<Finance />} />
                <Route path="/forensics" element={<Forensics />} />
                <Route path="/vendors" element={<Vendors />} />
                <Route path="/gemini" element={<GeminiControl />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
