import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';

// CartDrawer Component
export function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQty, 
  onRemoveItem, 
  onPlaceOrder 
}) {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const serviceCharge = subtotal > 0 ? 25 : 0; // ₹25 service/packaging charge
  const grandTotal = subtotal + tax + serviceCharge;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Sliding Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <FiShoppingBag className="text-lg font-bold" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-gray-900 text-lg">My Cart</h3>
                  <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">Table 12</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-bg-light transition-all duration-200 cursor-pointer"
                aria-label="Close Cart"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="w-24 h-24 rounded-full bg-bg-light flex items-center justify-center text-gray-300 mb-6">
                    <FiShoppingBag className="text-5xl" />
                  </div>
                  <h4 className="font-bold text-gray-800 text-lg mb-2">Your cart is empty</h4>
                  <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                    Looks like you haven't added anything to your cart yet. Go ahead and explore our delicious menu.
                  </p>
                  <button 
                    onClick={onClose}
                    className="mt-6 px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover shadow-md shadow-primary/10 transition-all duration-200 cursor-pointer"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="flex items-center gap-4 bg-bg-light p-3.5 rounded-2xl border border-gray-100"
                  >
                    {/* Item Image */}
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-xl object-cover bg-gray-200 border border-white shadow-sm flex-shrink-0"
                    />

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className={`w-2.5 h-2.5 rounded-sm flex-shrink-0 inline-flex items-center justify-center border ${
                          item.veg ? 'border-green-600 bg-green-50' : 'border-red-600 bg-red-50'
                        }`}>
                          <span className={`w-1 h-1 rounded-full ${item.veg ? 'bg-green-600' : 'bg-red-600'}`}></span>
                        </span>
                        <h4 className="font-bold text-gray-900 text-sm truncate">{item.name}</h4>
                      </div>
                      <p className="text-xs font-bold text-primary mb-2">₹{item.price}</p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 bg-white rounded-lg border border-gray-200 p-0.5 shadow-sm">
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-md hover:bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 cursor-pointer"
                          >
                            <FiMinus />
                          </button>
                          <span className="text-xs font-bold text-gray-800 w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-md hover:bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 cursor-pointer"
                          >
                            <FiPlus />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <FiTrash2 className="text-sm" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Checkout Pricing Details */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-white shadow-inner">
                <div className="space-y-2.5 mb-6 text-sm">
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Taxes (5% GST)</span>
                    <span>₹{tax}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Service & Packaging</span>
                    <span>₹{serviceCharge}</span>
                  </div>
                  <div className="flex justify-between text-gray-900 font-extrabold text-lg pt-2.5 border-t border-gray-100">
                    <span>Total Amount</span>
                    <span className="text-primary">₹{grandTotal}</span>
                  </div>
                </div>

                <button
                  onClick={onPlaceOrder}
                  className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-hover shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  Place Dine-In Order
                </button>
                <p className="text-[10px] text-gray-400 font-medium text-center mt-3">
                  Placed items will instantly notify the kitchen dashboard.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// SuccessModal Component
export function SuccessModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl z-10 border border-gray-100"
          >
            <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-green-100">
              <FiCheckCircle className="text-5xl animate-bounce" />
            </div>

            <h3 className="font-sans font-bold text-gray-900 text-xl mb-3">
              Order Placed!
            </h3>
            
            <p className="text-xs text-gray-500 leading-relaxed mb-8">
              Your order has been placed successfully from <span className="font-semibold text-gray-700">Table 12</span>. The chef has been notified and is beginning preparation!
            </p>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-primary text-white font-bold rounded-2xl hover:bg-primary-hover shadow-md shadow-primary/10 transition-all duration-300 cursor-pointer text-xs"
            >
              Continue Ordering
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
