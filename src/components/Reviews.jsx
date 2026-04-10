import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { reviews } from '../data';

const Reviews = () => {
  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-2">Our Clients</h3>
          <h2 className="text-4xl md:text-5xl font-serif font-bold italic">Whispers of Satisfaction</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded-full opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-luxury-gray p-8 rounded-3xl border border-white/5 relative group hover:border-gold/30 transition-all duration-500"
            >
              <div className="absolute -top-4 -left-4 p-4 bg-gold rounded-2xl text-luxury-black shadow-xl group-hover:rotate-12 transition-transform">
                <Quote size={24} />
              </div>

              <div className="flex mb-6 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < rev.rating ? 'fill-gold text-gold' : 'text-gray-600'} 
                  />
                ))}
              </div>

              <p className="text-gray-300 italic mb-8 leading-relaxed font-light">
                "{rev.comment}"
              </p>

              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white leading-none">{rev.name}</h4>
                  <span className="text-xs text-gray-500 uppercase tracking-widest mt-1 block">{rev.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
