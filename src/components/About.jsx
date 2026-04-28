import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Zap } from 'lucide-react';
import aboutImage from '/assets/bridal-cat.png';

const About = () => {
  return (
    <section id="about" className="py-24 bg-luxury-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border-8 border-luxury-gray">
              <img
                src={aboutImage}
                alt="About Gopal Jeweller"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 glass p-10 rounded-2xl border-gold/50 hidden md:block">
              <div className="text-4xl font-serif font-bold text-gold">25+</div>
              <div className="text-gray-300 uppercase tracking-widest text-xs font-bold">Years of Trust</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-4">Our Legacy</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 italic">Crafting Dreams into <br />Reality Since 1999</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-10 font-light">
              Gopal Jeweller has been a symbol of trust and excellence for over two decades. 
              Our journey began with a simple vision: to provide high-quality jewellery that 
              captures the essence of every celebration. Each piece in our collection is 
              handpicked and meticulously crafted to ensure the highest standards of purity 
              and design elegance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 text-gold rounded-xl">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">BIS Certified</h4>
                  <p className="text-sm text-gray-500">100% Purity guaranteed with hallmark certification.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 text-gold rounded-xl">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Trusted Quality</h4>
                  <p className="text-sm text-gray-500">Generations of families trust our craftsmanship.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
