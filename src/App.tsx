/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import RewardsBanner from './components/RewardsBanner';
import DealsSection from './components/DealsSection';
import Footer from './components/Footer';
import MenuPage from './pages/MenuPage';
import LocationsPage from './pages/LocationsPage';
import { useEffect } from 'react';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <FeaturedProducts />
      <RewardsBanner />
      <DealsSection />
    </motion.div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans selection:bg-mcd-yellow selection:text-mcd-black">
        <Navbar />
        
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/deals" element={<HomePage />} />
              <Route path="/rewards" element={<HomePage />} />
              <Route path="/locations" element={<LocationsPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        
        <Footer />

        {/* Mobile Sticky Order Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 md:hidden z-40 bg-white/80 backdrop-blur-md border-t border-gray-100">
          <Link 
            to="/menu"
            className="w-full bg-mcd-red text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            Order Now — Start Here
          </Link>
        </div>
      </div>
    </Router>
  );
}
