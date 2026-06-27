import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CustomerLanding from './pages/CustomerLanding';
import ChefDashboard from './pages/ChefDashboard';
import { mockOrders } from './data/mockData';

export default function App() {
  const [currentTab, setCurrentTab] = useState('customer'); // 'customer' or 'chef'
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(mockOrders);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  
  // Kitchen notification drawer state
  const [notifications, setNotifications] = useState([
    { 
      id: 'notif-init', 
      message: "🔔 Welcome Chef! Kitchen monitoring board is active.", 
      time: "12:13 PM" 
    }
  ]);

  // Listen to hash change for lightweight routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/chef') {
        setCurrentTab('chef');
      } else {
        setCurrentTab('customer');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run on initial render
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update URL hash when switching tabs
  const handleTabChange = (tab) => {
    setCurrentTab(tab);
    if (tab === 'chef') {
      window.location.hash = '#/chef';
    } else {
      window.location.hash = '#/';
    }
  };

  // Cart operations
  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.id === item.id);
      if (existing) {
        return prevCart.map((ci) => 
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateCartQty = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((ci) => (ci.id === itemId ? { ...ci, quantity: newQty } : ci))
    );
  };

  const handleRemoveFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.id !== itemId));
  };

  // Checkout placement
  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    const subtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
    const tax = Math.round(subtotal * 0.05);
    const totalCost = subtotal + tax + 25; // subtotal + tax + serviceCharge

    const newOrderIndex = orders.length + 1;
    const newOrderId = `ORD-2026-${String(newOrderIndex).padStart(3, '0')}`;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder = {
      id: newOrderId,
      tableNumber: "12",
      time: timeStr,
      items: cart.map((ci) => ({
        name: ci.name,
        quantity: ci.quantity,
        price: ci.price,
        veg: ci.veg
      })),
      status: "New",
      specialInstructions: "Placed via Dine-In Contactless QR Ordering.",
      total: totalCost
    };

    // Add order to list
    setOrders((prevOrders) => [newOrder, ...prevOrders]);

    // Send a notification to the kitchen dashboard
    const newNotif = {
      id: `notif-${Date.now()}`,
      message: `🔔 New Order Received from Table 12! (${newOrderId})`,
      time: timeStr
    };
    setNotifications((prevNotifs) => [newNotif, ...prevNotifs]);

    // UI resets
    setCart([]);
    setIsCartOpen(false);
    setSuccessModalOpen(true);
  };

  // Chef operations
  const handleOrderStatusChange = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );

    // Push state update alerts
    if (newStatus === 'Preparing') {
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newNotif = {
        id: `notif-${Date.now()}`,
        message: `👨‍🍳 Order ${orderId} is now Preparing!`,
        time: timeStr
      };
      setNotifications((prevNotifs) => [newNotif, ...prevNotifs]);
    }
  };

  const handleDismissNotification = (notifId) => {
    setNotifications((prevNotifs) => prevNotifs.filter((n) => n.id !== notifId));
  };

  const getCartCount = () => {
    return cart.reduce((acc, curr) => acc + curr.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      {currentTab === 'customer' ? (
        <>
          {/* Customer Sticky Navbar */}
          <Navbar 
            cartCount={getCartCount()} 
            onCartClick={() => setIsCartOpen(true)}
            currentTab={currentTab}
            setCurrentTab={handleTabChange}
          />
          
          {/* Main Customer Page */}
          <CustomerLanding 
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateCartQty={handleUpdateCartQty}
            onRemoveFromCart={handleRemoveFromCart}
            onPlaceOrder={handlePlaceOrder}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
            successModalOpen={successModalOpen}
            setSuccessModalOpen={setSuccessModalOpen}
            currentTab={currentTab}
            setCurrentTab={handleTabChange}
          />
        </>
      ) : (
        /* Kitchen/Chef Dashboard Page */
        <ChefDashboard 
          orders={orders}
          onOrderStatusChange={handleOrderStatusChange}
          notifications={notifications}
          onDismissNotification={handleDismissNotification}
          onBackToMenu={() => handleTabChange('customer')}
        />
      )}
    </div>
  );
}
