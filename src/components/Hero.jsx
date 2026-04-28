import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import heroBg from '/assets/hero-bg.png';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full"
        >
          <img
            src={heroBg}
            alt="Jewellery Background"
            className="w-full h-full object-cover opacity-40"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black"></div>
        <div className="absolute inset-0 bg-luxury-black/30"></div>
      </div>

      {/* Floating Particles Simulation */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * -100, Math.random() * 100],
              x: [null, Math.random() * 50, Math.random() * -50],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-gold uppercase tracking-[0.5em] text-sm md:text-base font-semibold mb-4">
            Luxury Jewellery for Every Occasion
          </h2>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight">
            Discover <span className="text-gold">Timeless</span> <br />
            Jewellery
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl font-light leading-relaxed mb-10">
            Elegance is not about being noticed, it's about being remembered. 
            Experience the finest craftsmanship and pure gold collections.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a
              href="#collection"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-3 w-full md:w-auto justify-center"
            >
              View Collection <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="https://wa.me/91XXXXXXXXXX"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center gap-3 w-full md:w-auto justify-center"
            >
              Order on WhatsApp <MessageCircle size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Down Arrow Animation */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={() => document.getElementById('categories').scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center p-1">
          <motion.div
            animate={{ height: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 bg-gold rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
