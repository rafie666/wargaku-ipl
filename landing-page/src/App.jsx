import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import RoleTabs from './components/RoleTabs';
import InstallGuide from './components/InstallGuide';
import DownloadSection from './components/DownloadSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import QrModal from './components/QrModal';
import RolesDetailPage from './components/RolesDetailPage';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'roles'
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  // Sync hash navigation (#detail-peran)
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#detail-peran') {
        setCurrentView('roles');
      } else if (window.location.hash === '' || window.location.hash === '#') {
        setCurrentView('home');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openRolesDetail = (roleId = null) => {
    setSelectedRoleId(roleId);
    setCurrentView('roles');
    window.location.hash = '#detail-peran';
  };

  const navigateHome = () => {
    setCurrentView('home');
    if (window.location.hash === '#detail-peran') {
      window.history.pushState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If viewing dedicated Roles Detail Page
  if (currentView === 'roles') {
    return (
      <RolesDetailPage
        initialRoleId={selectedRoleId}
        onBack={navigateHome}
      />
    );
  }

  // Default: Main Landing Page
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-brand-600 selection:text-white">
      {/* Fixed Navigation */}
      <Navbar 
        onOpenQr={() => setQrModalOpen(true)}
        onOpenRolesDetail={openRolesDetail}
        onNavigateHome={navigateHome}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onOpenQr={() => setQrModalOpen(true)} />
        <Features />
        <RoleTabs onOpenRolesDetail={openRolesDetail} />
        <InstallGuide />
        <DownloadSection onOpenQr={() => setQrModalOpen(true)} />
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer onOpenQr={() => setQrModalOpen(true)} />

      {/* Scan QR Modal */}
      <QrModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
      />
    </div>
  );
}
