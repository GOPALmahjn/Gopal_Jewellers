import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductShowcase from './components/ProductShowcase';
import Reviews from './components/Reviews';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-luxury-black text-white">
      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-luxury-black"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: 360,
                  borderRadius: ["20%", "50%", "50%", "20%"],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 border-t-2 border-gold rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-gold font-serif text-xl font-bold">GJ</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!loading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Scroll Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gold z-[60] origin-left"
            style={{ scaleX: scrollYProgress }}
          />
          <Navbar />
          <Hero />
          <CategorySection />
          <ProductShowcase />
          <About />
          <Reviews />
          <Contact />
          <Footer />
        </motion.main>
      )}
    </div>
  );
}

export default App;
