import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiStar, FiClock, FiPlus, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import HeroBanner from '../components/HeroBanner';
import { 
  SearchBar, 
  CategoryFilter, 
  FoodCard, 
  SkeletonCard 
} from '../components/MenuComponents';
import { CartDrawer, SuccessModal } from '../components/CartComponents';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { menuItems, categories, filterTags } from '../data/mockData';

export default function CustomerLanding({ 
  cart, 
  onAddToCart, 
  onUpdateCartQty, 
  onRemoveFromCart, 
  onPlaceOrder, 
  isCartOpen, 
  setIsCartOpen,
  successModalOpen,
  setSuccessModalOpen,
  currentTab,
  setCurrentTab
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTag, setActiveTag] = useState('All');
  const [filteredItems, setFilteredItems] = useState(menuItems);
  const [menuLoading, setMenuLoading] = useState(false);

  const specialsRef = useRef(null);

  // Specials dishes (select 5 premium dishes)
  const specials = menuItems.filter(item => item.recommended || item.popular).slice(0, 5);

  // Filter logic with loading animation trigger
  useEffect(() => {
    setMenuLoading(true);
    const delayDebounce = setTimeout(() => {
      let result = menuItems;

      // Filter by Search Query
      if (searchQuery.trim() !== '') {
        result = result.filter(item => 
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // Filter by Category
      if (activeCategory !== 'All') {
        result = result.filter(item => item.category === activeCategory);
      }

      // Filter by Special Tags (Veg, Non-Veg, Popular, Recommended)
      if (activeTag === 'Veg') {
        result = result.filter(item => item.veg);
      } else if (activeTag === 'Non-Veg') {
        result = result.filter(item => !item.veg);
      } else if (activeTag === 'Popular') {
        result = result.filter(item => item.popular);
      } else if (activeTag === 'Recommended') {
        result = result.filter(item => item.recommended);
      }

      setFilteredItems(result);
      setMenuLoading(false);
    }, 600); // 600ms skeleton simulator

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, activeCategory, activeTag]);

  const scrollSpecials = (direction) => {
    if (specialsRef.current) {
      const { scrollLeft, clientWidth } = specialsRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2;
      specialsRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const getCartCount = () => {
    return cart.reduce((acc, curr) => acc + curr.quantity, 0);
  };

  return (
    <div className="pt-24 bg-white min-h-screen">
      {/* Scroll target for home */}
      <div id="home-top"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <HeroBanner 
          onExploreMenu={() => {
            const menuEl = document.getElementById('menu');
            if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          onViewCart={() => setIsCartOpen(true)}
        />

        {/* Today's Specials - Horizontal Scroll */}
        <section id="specials" className="py-12 border-t border-gray-100">
          <div className="flex items-center justify-between mb-8 px-1">
            <div>
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">Chef Recommended</span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mt-1">
                Today's Specials
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollSpecials('left')}
                className="w-10 h-10 rounded-full border border-gray-250 bg-white hover:bg-bg-light hover:text-primary flex items-center justify-center font-bold shadow-sm transition-all cursor-pointer"
                aria-label="Scroll Left"
              >
                <FiChevronLeft className="text-lg" />
              </button>
              <button
                onClick={() => scrollSpecials('right')}
                className="w-10 h-10 rounded-full border border-gray-250 bg-white hover:bg-bg-light hover:text-primary flex items-center justify-center font-bold shadow-sm transition-all cursor-pointer"
                aria-label="Scroll Right"
              >
                <FiChevronRight className="text-lg" />
              </button>
            </div>
          </div>

          {/* Specials Container */}
          <div 
            ref={specialsRef}
            className="flex overflow-x-auto gap-6 pb-6 px-1 no-scrollbar scroll-smooth"
          >
            {specials.map((dish) => (
              <div 
                key={dish.id} 
                className="flex-shrink-0 w-72 sm:w-80 bg-bg-light rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-secondary text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                    Today's Choice
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur px-2 py-0.5 rounded-lg text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                    <FiStar className="text-yellow-500 fill-yellow-500" /> {dish.rating}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-gray-900 text-base mb-1">{dish.name}</h4>
                  <p className="text-xs text-gray-500 mb-4 line-clamp-1">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-gray-900">₹{dish.price}</span>
                    <button
                      onClick={() => onAddToCart(dish)}
                      className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover shadow-md shadow-primary/15 transition-all duration-300 cursor-pointer flex items-center gap-1"
                    >
                      <FiPlus /> Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Menu Section with Search, Category filters & Grid */}
        <section id="menu" className="py-16 border-t border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">Our Selection</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mt-2">
              Browse Our Menu
            </h2>
            <p className="text-sm text-gray-500 mt-3.5">
              Filter by your preferences or search for a specific dish. We prepare everything fresh on order.
            </p>
          </div>

          {/* Search bar */}
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          {/* Category & Tags Filters */}
          <CategoryFilter 
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            tags={filterTags}
            activeTag={activeTag}
            onTagChange={setActiveTag}
          />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[400px]">
            {menuLoading ? (
              // Loading skeletons
              Array.from({ length: 8 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))
            ) : filteredItems.length === 0 ? (
              <div className="col-span-full py-16 flex flex-col items-center justify-center text-center">
                <p className="text-gray-400 text-lg font-medium mb-1">No items found matching your filters</p>
                <p className="text-gray-400 text-xs">Try selecting a different category or clearing your search query.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                    setActiveTag('All');
                  }}
                  className="mt-6 px-5 py-2.5 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-primary-hover transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              // Render Food Cards
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  const cartItem = cart.find(ci => ci.id === item.id);
                  const qty = cartItem ? cartItem.quantity : 0;
                  return (
                    <FoodCard
                      key={item.id}
                      item={item}
                      cartQty={qty}
                      onAddToCart={onAddToCart}
                      onUpdateQty={onUpdateCartQty}
                    />
                  );
                })}
              </AnimatePresence>
            )}
          </div>
        </section>

        {/* About Section - Alternating grid layouts */}
        <section id="about" className="py-20 border-t border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">Our Story</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mt-2">
              About The Green Olive
            </h2>
          </div>

          <div className="space-y-24">
            
            {/* Story 1: Restaurant Story */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 space-y-4">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">Since 2012</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">A Heritage of Culinary Art</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Established in the heart of Bengaluru, The Green Olive has been serving authentic multi-cuisine dishes prepared with absolute passion. What started as a small, green culinary experiment has blossomed into a fine-dining landmark celebrated for its fresh ingredients and gourmet flavors.
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  We believe dining should be an adventure. Our new digital QR-based dine-in ordering ensures that you spend less time waiting and more time enjoying your food.
                </p>
              </div>
              <div className="flex-1 w-full aspect-video rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80" 
                  alt="Restaurant Interior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Story 2: Meet our Chef */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
              <div className="flex-1 space-y-4">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">Our Culinary Genius</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Meet Chef Ramaswamy</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  With over 20 years of experience in Michelin-starred tandoors and wok-stations across the globe, Chef Ramaswamy crafts every dish on our menu. His signature style combines traditional cooking techniques with local organic elements to create unexpected, premium flavor profiles.
                </p>
                <blockquote className="border-l-4 border-secondary pl-4 italic text-sm text-gray-600 font-medium">
                  "Food is a silent conversation between the kitchen and the guest. We make sure that conversation is absolutely delightful."
                </blockquote>
              </div>
              <div className="flex-1 w-full aspect-video rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80" 
                  alt="Our Executive Chef"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Story 3: Fresh Ingredients & Hygienic Kitchen */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 space-y-5">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">Quality Guaranteed</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Farm-to-Fork Freshness</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  We partner directly with farmers in the region to fetch fresh organic vegetables, herbs, and milk daily. Absolutely no artificial colorings, MSG, or chemical preservatives are used in our preparations.
                </p>
                
                <div className="border-t border-gray-100 pt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-lg bg-green-50 text-green-600 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 font-bold border border-green-150">✓</span>
                    <div>
                      <h5 className="text-sm font-bold text-gray-800">Hygienic Smart Kitchen</h5>
                      <p className="text-[11px] text-gray-400">Our kitchen is sterilized hourly and adheres to ISO 22000 standards.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-lg bg-green-50 text-green-600 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 font-bold border border-green-150">✓</span>
                    <div>
                      <h5 className="text-sm font-bold text-gray-800">100% Traceable Oils</h5>
                      <p className="text-[11px] text-gray-400">Cold-pressed olive and sesame oils, certified free of adulteration.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 w-full aspect-video rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80" 
                  alt="Hygienic Organic Kitchen"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Gallery Component */}
            <div className="pt-12">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mb-8">Restaurant Gallery</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&auto=format&fit=crop&q=80"
                ].map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-gray-150 shadow-sm">
                    <img 
                      src={img} 
                      alt={`Gallery item ${idx + 1}`} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />

      </div>

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={onUpdateCartQty}
        onRemoveItem={onRemoveFromCart}
        onPlaceOrder={onPlaceOrder}
      />

      {/* Success checkout modal */}
      <SuccessModal 
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
      />

      {/* Footer */}
      <Footer currentTab={currentTab} setCurrentTab={setCurrentTab} />

    </div>
  );
}
