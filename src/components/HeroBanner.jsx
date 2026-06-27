import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiShoppingCart } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';

export default function HeroBanner({ onExploreMenu, onViewCart }) {
  return (
    <div id="home" className="relative bg-bg-light rounded-3xl overflow-hidden mb-12 shadow-sm border border-gray-100">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full filter blur-3xl -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/5 rounded-full filter blur-3xl -ml-20 -mb-20"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-20 lg:px-12 flex flex-col-reverse md:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary font-semibold text-xs tracking-wider uppercase rounded-full mb-6"
          >
            <FaLeaf /> Gourmet Dine-In Experience
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight mb-4"
          >
            The Green <span className="text-secondary">Olive</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 font-medium mb-2"
          >
            Welcome! You are ordering from <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-lg">Table 12</span>
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm text-gray-500 max-w-md mb-8"
          >
            Enjoy delicious, gourmet dishes fresh from our kitchen. Simply add items to your cart and place your order directly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <button
              onClick={onExploreMenu}
              className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all duration-300 flex items-center justify-center gap-2 hover:translate-x-1 cursor-pointer"
            >
              Explore Menu <FiArrowRight className="text-lg" />
            </button>
            <button
              onClick={onViewCart}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-gray-800 border border-gray-200 font-semibold rounded-2xl hover:bg-bg-light hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              View Cart <FiShoppingCart className="text-lg" />
            </button>
          </motion.div>
        </div>

        {/* Hero Image */}
        <div className="flex-1 w-full flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] rounded-full border-12 border-white shadow-2xl overflow-hidden bg-white"
          >
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80" 
              alt="Premium Restaurant Dish"
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay float badges */}
            <div className="absolute top-10 left-4 bg-white/95 backdrop-blur shadow-lg rounded-2xl p-3 flex items-center gap-3 animate-bounce">
              <span className="text-2xl">⭐</span>
              <div>
                <p className="text-xs font-bold text-gray-800">Top Rated</p>
                <p className="text-[10px] text-gray-500">4.9/5 Average</p>
              </div>
            </div>
            <div className="absolute bottom-10 right-4 bg-white/95 backdrop-blur shadow-lg rounded-2xl p-3 flex items-center gap-3 animate-pulse delay-500">
              <span className="text-2xl">🌱</span>
              <div>
                <p className="text-xs font-bold text-gray-800">100% Fresh</p>
                <p className="text-[10px] text-gray-500">Organic Produce</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
