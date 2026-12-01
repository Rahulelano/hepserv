import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHashRouter } from '@/lib/router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';
import CallFloatingButton from '@/components/CallFloatingButton';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import GalleryPage from '@/pages/GalleryPage';
import AdminDashboard from '@/pages/AdminDashboard';
import ContactPage from '@/pages/ContactPage';
import ServicePage from '@/pages/ServicePage';
import BrandAppliancePage from '@/pages/BrandAppliancePage';
import { services } from '@/data/services';
import { brands } from '@/data/brands';

const serviceSlugs = new Set(services.map((s) => s.slug));

function App() {
  const [{ path }, navigate] = useHashRouter();

  // 0. Dedicated Admin Dashboard - If we use /admin, ONLY the admin panel opens
  if (path === '/admin' || path === 'admin') {
    return <AdminDashboard navigate={navigate} />;
  }

  const renderPage = () => {
    if (path === '/' || path === '') {
      return <HomePage navigate={navigate} />;
    }
    if (path === '/about') {
      return <AboutPage navigate={navigate} />;
    }
    if (path === '/gallery') {
      return <GalleryPage navigate={navigate} />;
    }
    if (path === '/contact') {
      return <ContactPage />;
    }

    const rawSlug = path.replace(/^\//, '').toLowerCase().trim();

    // 1. Core service pages (e.g. /washing-machine-service)
    if (serviceSlugs.has(rawSlug)) {
      return <ServicePage slug={rawSlug} navigate={navigate} />;
    }

    // Normalize typo alias 'seimens' -> 'siemens'
    const slug = rawSlug.replace(/^seimens/, 'siemens');

    // Block deleted pages
    const deletedSlugs = new Set([
      'bosch-microwave-oven-service',
      'bosch-microwave-service',
      'bosch-microwave-oven',
      'ifb-refrigerator-service',
      'ifb-refrigerator',
      'siemens-refrigerator-service',
      'siemens-refrigerator',
      'bosch-refrigerator-service',
      'bosch-refrigerator',
      'siemens-tv-service',
      'siemens-tv',
      'seimens-tv-service',
      'seimens-tv',
      'ifb-tv-service',
      'ifb-tv',
      'bosch-tv-service',
      'bosch-tv',
      'siemens-ac-service',
      'siemens-ac',
      'seimens-ac-service',
      'seimens-ac',
      'bosch-ac-service',
      'bosch-ac',
      'ifb-ac-service',
      'ifb-ac',
    ]);

    if (deletedSlugs.has(slug)) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-white">
          <div className="text-center px-4">
            <h1 className="text-3xl font-bold text-[#004fa0] mb-3">Page Not Found</h1>
            <p className="text-slate-600 mb-6">The page you&apos;re looking for doesn&apos;t exist.</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2.5 rounded-xl bg-[#fc6102] text-white font-bold text-sm hover:bg-[#e05500] transition-all shadow-lg shadow-orange-500/25"
            >
              Go to Home
            </button>
          </div>
        </div>
      );
    }

    // 2. Brand-Appliance Dedicated Pages (e.g. /samsung-washing-machine-service, /siemens-washing-machine-service)
    for (const brand of brands) {
      const brandIdentifiers = [brand.id, brand.name.toLowerCase(), brand.id.replace(/-/g, '')];
      for (const bId of brandIdentifiers) {
        if (slug.startsWith(`${bId}-`)) {
          const servicePart = slug.slice(bId.length + 1);
          const matchedService = services.find(
            (s) =>
              s.slug === servicePart ||
              s.slug === `${servicePart}-service` ||
              servicePart === s.slug.replace(/-service$/, '')
          );
          if (
            matchedService &&
            brand.popularAppliances.some((a) => a.serviceSlug === matchedService.slug)
          ) {
            return (
              <BrandAppliancePage
                brand={brand}
                service={matchedService}
                navigate={navigate}
              />
            );
          }
        }
      }
    }

    // 404
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-white">
        <div className="text-center px-4">
          <h1 className="text-3xl font-bold text-[#004fa0] mb-3">Page Not Found</h1>
          <p className="text-slate-600 mb-6">The page you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-xl bg-[#fc6102] text-white font-bold hover:bg-[#e05500] transition-all shadow-lg shadow-orange-500/25"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [path]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#fc6102]/20 selection:text-[#004fa0]">
      <Navbar currentPath={path} navigate={navigate} />
      <main className="flex-1 overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer navigate={navigate} />
      <CallFloatingButton />
      <WhatsAppFloatingButton />
    </div>
  );
}

export default App;
