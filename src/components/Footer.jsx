import React from 'react';
import { Camera, Share2, Send, Mail, ArrowUp } from 'lucide-react';


const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-black pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-gold mb-6 uppercase tracking-wider">Gopal Jeweller</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Timeless craftsmanship and exquisite designs for the moments that matter most since 1999.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-luxury-black transition-all">
                <Camera size={18} />

              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-luxury-black transition-all">
                <Share2 size={18} />

              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-luxury-black transition-all">
                <Send size={18} />

              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#categories" className="hover:text-gold transition-colors">Categories</a></li>
              <li><a href="#collection" className="hover:text-gold transition-colors">Collection</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">Our Legacy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-gold transition-colors">Custom Designs</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Gold Exchange</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Jewellery Cleaning</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Free Consultation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-6">Subscribe to get updates on our latest collections.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email"
                className="bg-luxury-gray border border-white/5 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold/50 w-full"
              />
              <button className="bg-gold text-luxury-black p-2 rounded-full hover:bg-gold-premium transition-all">
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-10">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Gopal Jeweller. All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-500 hover:text-gold transition-all group"
          >
            <span className="text-sm font-bold uppercase tracking-widest">Back to top</span>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-gold group-hover:text-luxury-black">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
