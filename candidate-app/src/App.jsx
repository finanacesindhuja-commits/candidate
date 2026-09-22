import React from 'react';
import { Router, useRouter } from './router/Router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import CareersPage from './pages/CareersPage';
import QRCodeModal from './components/QRCodeModal';
import PullToRefresh from './components/PullToRefresh';

function AppRoutes() {
  const { path } = useRouter();

  if (path === '/qr') {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <QRCodeModal isOpen={true} onClose={() => window.location.href = '/'} url={window.location.origin} />
      </div>
    );
  }

  const Page = path === '/about' ? AboutPage
    : path === '/services' ? ServicesPage
    : path === '/careers' || path === '/apply' ? CareersPage
    : HomePage;

  return (
    <PullToRefresh>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Page />
        </main>
        <Footer />
      </div>
    </PullToRefresh>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
