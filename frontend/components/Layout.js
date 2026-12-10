/**
 * Layout Component
 * Main layout wrapper with page transition animations
 */

'use client';

import Navigation from './Navigation';
import Footer from './Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AuthProvider } from '../context/AuthContext';

export default function Layout({ children }) {
  const [isClient, setIsClient] = useState(false);
  const pathname = usePathname() || '/';
  // Internal tools keep the original dark theme; the public site is light.
  const isDarkArea = /^\/(admin|dashboard|profile)(\/|$)/.test(pathname);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const pageTransition = {
    duration: 0.5,
    ease: [0.43, 0.13, 0.23, 0.96],
  };

  return (
    <AuthProvider>
      <div className={`min-h-screen flex flex-col ${isDarkArea ? 'theme-dark' : 'bg-canvas text-ink-900'}`}>
        {/* Skip link for keyboard users */}
        <a href="#main-content" className="skip-link">Skip to main content</a>

        {/* Navigation */}
        <Navigation />

        {/* Main Content with Page Transitions */}
        <main id="main-content" className="flex-grow">
          {isClient && (
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={pageTransition}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          )}
          {!isClient && children}
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </AuthProvider>
  );
}
