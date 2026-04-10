import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data';

const CategorySection = () => {
  return (
    <section id="categories" className="py-24 bg-luxury-black overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-2">Heritage & Style</h3>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Shop by Category</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative cursor-pointer"
            >
              <div className="relative h-[400px] overflow-hidden rounded-2xl border border-white/10 group-hover:border-gold/50 transition-all duration-500">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/20 to-transparent group-hover:from-gold/20 transition-all duration-500"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-2xl font-serif font-bold text-white mb-2">{cat.name}</h4>
                  <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {cat.description}
                  </p>
                  <motion.div
                    className="w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-500"
                  />
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -inset-1 rounded-2xl bg-gold/0 group-hover:bg-gold/5 blur-xl transition-all duration-500 -z-10"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
