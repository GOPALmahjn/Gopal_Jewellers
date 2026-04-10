import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data';
import { ShoppingCart, Heart, Search, X, MessageCircle } from 'lucide-react';

const ProductShowcase = () => {
  const [filter, setFilter] = useState('All');
  const [priceRange, setPriceRange] = useState(500000); // Max price
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    let result = products;
    if (filter !== 'All') {
      result = result.filter(p => p.category === filter);
    }
    result = result.filter(p => p.price <= priceRange);
    setFilteredProducts(result);
  }, [filter, priceRange]);

  const categories = ['All', 'Gold', 'Silver', 'Artificial', 'Bridal'];

  return (
    <section id="collection" className="py-24 bg-luxury-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-2">Exquisite Collection</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Featured Pieces</h2>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex bg-luxury-gray p-1 rounded-full border border-white/5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    filter === cat ? 'bg-gold text-luxury-black shadow-lg' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-12 flex items-center gap-6">
          <span className="text-gray-400 text-sm font-medium">Max Price: ₹{priceRange.toLocaleString()}</span>
          <input
            type="range"
            min="1000"
            max="500000"
            step="1000"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full md:w-64 accent-gold"
          />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-luxury-gray rounded-3xl overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-500"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="p-3 bg-white text-luxury-black rounded-full hover:bg-gold transition-colors duration-300"
                    >
                      <Search size={20} />
                    </button>
                    <button className="p-3 bg-white text-luxury-black rounded-full hover:bg-gold transition-colors duration-300">
                      <Heart size={20} />
                    </button>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-gold text-xs font-bold uppercase tracking-widest">{product.category}</span>
                    <span className="text-white font-bold">₹{product.price.toLocaleString()}</span>
                  </div>
                  <h4 className="text-xl font-serif font-bold mb-6 group-hover:text-gold transition-colors">
                    {product.name}
                  </h4>
                  
                  <button
                    onClick={() => {
                      const msg = `I want to order ${product.name} - ₹${product.price}`;
                      window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`, '_blank');
                    }}
                    className="w-full flex items-center justify-center gap-3 py-3 border border-gold/30 rounded-xl text-gold font-bold hover:bg-gold hover:text-luxury-black transition-all duration-300"
                  >
                    <MessageCircle size={20} /> Order on WhatsApp
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found in this category or price range.
          </div>
        )}
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 glass backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-luxury-gray max-w-5xl w-full rounded-3xl overflow-hidden shadow-2xl relative border border-white/10"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-luxury-black/50 text-white rounded-full hover:bg-gold hover:text-luxury-black transition-all"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/2 relative bg-luxury-black">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-contain max-h-[600px]"
                  />
                </div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <span className="text-gold font-bold uppercase tracking-[0.2em] mb-4">
                    {selectedProduct.category} Collection
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif font-bold mb-6">{selectedProduct.name}</h3>
                  <div className="text-2xl font-bold mb-8">₹{selectedProduct.price.toLocaleString()}</div>
                  <p className="text-gray-400 mb-10 leading-relaxed italic">
                    {selectedProduct.description}
                  </p>
                  
                  <div className="flex flex-col gap-4">
                    <button
                      onClick={() => {
                        const msg = `I want to order ${selectedProduct.name} - ₹${selectedProduct.price}`;
                        window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`, '_blank');
                      }}
                      className="btn-primary w-full flex items-center justify-center gap-3"
                    >
                      <MessageCircle size={24} /> Order via WhatsApp
                    </button>
                    <button className="py-4 border border-white/10 rounded-full font-bold hover:bg-white/5 transition-colors">
                      Inquire Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProductShowcase;
