import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiStar, FiClock, FiPlus, FiMinus } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';

// SearchBar Component
export function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-xl mx-auto mb-8">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
        <FiSearch className="text-xl" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for delicious dishes, pizzas, desserts..."
        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 bg-white transition-all duration-300 outline-none text-gray-800 placeholder-gray-400 font-sans shadow-sm"
      />
    </div>
  );
}

// CategoryFilter Component
export function CategoryFilter({ 
  categories, 
  activeCategory, 
  onCategoryChange,
  activeTag,
  onTagChange,
  tags 
}) {
  return (
    <div className="mb-10 space-y-4">
      {/* Horizontal Scrolling Food Categories */}
      <div>
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">Food Categories</h3>
        <div className="flex overflow-x-auto py-2 px-1 gap-3 no-scrollbar scroll-smooth">
          <button
            onClick={() => onCategoryChange('All')}
            className={`px-5 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 cursor-pointer shadow-sm ${
              activeCategory === 'All'
                ? 'bg-primary text-white scale-105 shadow-primary/20'
                : 'bg-bg-light text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Menu
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 cursor-pointer shadow-sm ${
                activeCategory === category
                  ? 'bg-primary text-white scale-105 shadow-primary/20'
                  : 'bg-bg-light text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Dietary & Highlight Tags */}
      <div>
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">Special Filters</h3>
        <div className="flex flex-wrap gap-2.5 px-1">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => onTagChange(tag)}
              className={`px-4 py-2 rounded-full font-semibold text-xs transition-all duration-300 cursor-pointer border ${
                activeTag === tag
                  ? 'bg-secondary text-white border-secondary shadow-md shadow-secondary/15'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-bg-light'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// QuantitySelector Component
export function QuantitySelector({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="flex items-center gap-3 bg-bg-light rounded-xl p-1 border border-gray-200">
      <button
        onClick={onDecrease}
        className="w-8 h-8 rounded-lg bg-white text-gray-600 hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center justify-center font-bold shadow-sm cursor-pointer"
        aria-label="Decrease Quantity"
      >
        <FiMinus />
      </button>
      <span className="font-bold text-gray-800 w-6 text-center text-sm">{quantity}</span>
      <button
        onClick={onIncrease}
        className="w-8 h-8 rounded-lg bg-white text-gray-600 hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center justify-center font-bold shadow-sm cursor-pointer"
        aria-label="Increase Quantity"
      >
        <FiPlus />
      </button>
    </div>
  );
}

// FoodCard Component
export function FoodCard({ item, cartQty, onAddToCart, onUpdateQty }) {
  const { id, name, description, price, veg, rating, prepTime, popular, recommended, image } = item;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 hover:border-gray-200/50 transition-all duration-300 flex flex-col group h-full"
    >
      {/* Product Image */}
      <div className="relative aspect-video overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {/* Veg / Non-Veg Badge */}
          <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg uppercase tracking-wider inline-flex items-center gap-1 shadow-sm ${
            veg 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${veg ? 'bg-green-600' : 'bg-red-600'}`}></span>
            {veg ? 'Veg' : 'Non-Veg'}
          </span>
          
          {/* Popular / Recommended Badges */}
          {popular && (
            <span className="bg-orange-100 text-orange-800 border border-orange-200 px-2.5 py-1 text-[10px] font-bold rounded-lg uppercase tracking-wider shadow-sm">
              🔥 Popular
            </span>
          )}
          {recommended && (
            <span className="bg-blue-100 text-blue-800 border border-blue-200 px-2.5 py-1 text-[10px] font-bold rounded-lg uppercase tracking-wider shadow-sm">
              🌟 Chef Choice
            </span>
          )}
        </div>

        {/* Rating & Prep Time */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <span className="bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
            <FiStar className="text-yellow-500 fill-yellow-500" /> {rating.toFixed(1)}
          </span>
          <span className="bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
            <FiClock className="text-primary" /> {prepTime}m
          </span>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-sans font-bold text-gray-900 text-lg mb-1.5 group-hover:text-primary transition-colors duration-200">
            {name}
          </h4>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
            {description}
          </p>
        </div>

        {/* Price & Cart Actions */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 font-medium">Price</span>
            <span className="text-xl font-extrabold text-gray-900">₹{price}</span>
          </div>

          <div>
            {cartQty > 0 ? (
              <QuantitySelector
                quantity={cartQty}
                onIncrease={() => onUpdateQty(id, cartQty + 1)}
                onDecrease={() => onUpdateQty(id, cartQty - 1)}
              />
            ) : (
              <button
                onClick={() => onAddToCart(item)}
                className="px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover shadow-md shadow-primary/10 transition-all duration-300 flex items-center gap-1.5 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                <FiPlus className="text-sm font-bold" /> Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// SkeletonCard Component
export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full animate-pulse">
      {/* Product Image Skeleton */}
      <div className="aspect-video bg-gray-200 relative"></div>
      
      {/* Product Content Skeleton */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2.5">
          <div className="h-5 bg-gray-200 rounded-md w-3/4"></div>
          <div className="space-y-1.5">
            <div className="h-3 bg-gray-200 rounded-md w-full"></div>
            <div className="h-3 bg-gray-200 rounded-md w-5/6"></div>
          </div>
        </div>
        
        {/* Footer Skeleton */}
        <div className="flex items-center justify-between mt-6 pt-3 border-t border-gray-100">
          <div className="space-y-1.5">
            <div className="h-3 bg-gray-200 rounded-md w-10"></div>
            <div className="h-5 bg-gray-200 rounded-md w-16"></div>
          </div>
          <div className="h-9 bg-gray-200 rounded-xl w-24"></div>
        </div>
      </div>
    </div>
  );
}
