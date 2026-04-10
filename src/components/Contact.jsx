import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Mail, MessageCircle, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-luxury-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-4">Connect With Us</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 italic">Visit Our Store</h2>
            <p className="text-gray-400 mb-12 text-lg font-light leading-relaxed">
              We'd love to assist you in finding the perfect piece of luxury. 
              Visit our showroom or reach out to us via WhatsApp for a personalized consultation.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-luxury-gray border border-white/5 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-1">Call Us</h4>
                  <p className="text-xl font-serif font-bold text-white">+91 98XXX XXXXX</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-luxury-gray border border-white/5 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-1">Showroom</h4>
                  <p className="text-xl font-serif font-bold text-white">Main Market, City Name, India</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-luxury-gray border border-white/5 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all duration-300">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-1">Hours</h4>
                  <p className="text-xl font-serif font-bold text-white">Mon - Sat: 10AM - 8PM</p>
                </div>
              </div>
            </div>

            <motion.a
              href="https://wa.me/91XXXXXXXXXX"
              whileHover={{ scale: 1.05 }}
              className="mt-12 inline-flex items-center gap-4 bg-[#25D366] text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-[#25D366]/40 transition-shadow"
            >
              <MessageCircle size={24} /> Message us on WhatsApp
            </motion.a>
          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 h-[500px] rounded-3xl overflow-hidden grayscale contrast-125 border border-white/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5!2sShop%20Location!5e0!3m2!1sen!2sin!4v1"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
