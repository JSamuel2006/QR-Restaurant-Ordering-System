import React, { useState, useEffect } from 'react';
import { 
  Sidebar, 
  DashboardStatisticsCard, 
  OrderCard, 
  NotificationCard 
} from '../components/ChefComponents';
import { 
  FiClock, FiTrendingUp, FiActivity, FiCheckSquare, 
  FiBell, FiChevronRight, FiSliders, FiList, FiAlertTriangle 
} from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';

export default function ChefDashboard({ 
  orders, 
  onOrderStatusChange, 
  notifications, 
  onDismissNotification,
  onBackToMenu 
}) {
  const [activeWorkflowTab, setActiveWorkflowTab] = useState('all'); // all, New, Preparing, Ready, Completed
  const [timeStr, setTimeStr] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const [showNotifications, setShowNotifications] = useState(false);

  // Update clock every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const getFilteredOrders = () => {
    if (activeWorkflowTab === 'all') {
      return orders;
    }
    return orders.filter(order => order.status === activeWorkflowTab);
  };

  // Stats counters
  const activeOrdersCount = orders.filter(o => o.status !== 'Completed').length;
  const preparingCount = orders.filter(o => o.status === 'Preparing').length;
  const readyCount = orders.filter(o => o.status === 'Ready').length;
  const completedCount = orders.filter(o => o.status === 'Completed').length;

  const filteredOrders = getFilteredOrders();

  const handleStatusUpdate = (orderId, nextStatus) => {
    onOrderStatusChange(orderId, nextStatus);
  };

  const getTodayDateString = () => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <div className="flex bg-bg-light min-h-screen text-gray-800 font-sans">
      
      {/* Sidebar Nav */}
      <Sidebar 
        activeTab={activeWorkflowTab} 
        onTabChange={setActiveWorkflowTab} 
        onBackToMenu={onBackToMenu}
      />

      {/* Main Dashboard Area */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        
        {/* Top Navigation */}
        <header className="bg-white border-b border-gray-150 py-4 px-8 sticky top-0 flex items-center justify-between z-20 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="bg-slate-100 text-slate-600 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border border-slate-200">
              <FiClock className="text-primary" /> {getTodayDateString()} at {timeStr}
            </span>
          </div>

          <div className="flex items-center gap-5">
            {/* Notification Bell Panel Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2.5 rounded-xl bg-bg-light text-gray-600 hover:text-primary transition-all cursor-pointer relative border border-gray-200"
                aria-label="Toggle notifications"
              >
                <FiBell className="text-lg" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-secondary rounded-full border-2 border-white animate-pulse"></span>
                )}
              </button>

              {/* Notification Overlay Menu */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-150 rounded-2xl shadow-xl p-4 z-30 space-y-3">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <span className="text-xs font-bold text-gray-800">Alert Center</span>
                    <span className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full">{notifications.length} New</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-2.5 no-scrollbar">
                    {notifications.length === 0 ? (
                      <p className="text-[11px] text-gray-400 text-center py-4 font-medium">No new kitchen alerts.</p>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="text-xs bg-bg-light p-2.5 rounded-xl border border-gray-100 relative">
                          <p className="font-bold text-gray-700 pr-4">{notif.message}</p>
                          <span className="text-[9px] text-gray-400 block mt-1 font-semibold">{notif.time}</span>
                          <button 
                            onClick={() => onDismissNotification(notif.id)}
                            className="absolute top-2 right-2 text-gray-400 hover:text-gray-900 font-bold"
                          >
                            ×
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Chef Profile Badge */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-black shadow-sm">
                CR
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-gray-900 leading-tight">Chef Ramaswamy</p>
                <p className="text-[10px] text-gray-400 font-semibold uppercase">Head Chef</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body Content */}
        <main className="flex-1 p-8 space-y-8 max-w-7xl mx-auto w-full">
          
          {/* Header Title */}
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Kitchen Control Center</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">Order Monitoring Board</h2>
          </div>

          {/* Quick Notification Alert Bar */}
          {notifications.length > 0 && (
            <NotificationCard 
              msg={notifications[0].message}
              time={notifications[0].time}
              onClear={() => onDismissNotification(notifications[0].id)}
            />
          )}

          {/* Dashboard Summary Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardStatisticsCard 
              title="Active Orders" 
              value={activeOrdersCount} 
              type="active" 
              icon={<FiActivity />} 
            />
            <DashboardStatisticsCard 
              title="Preparing" 
              value={preparingCount} 
              type="preparing" 
              icon={<FiClock />} 
            />
            <DashboardStatisticsCard 
              title="Ready to Serve" 
              value={readyCount} 
              type="ready" 
              icon={<FiTrendingUp />} 
            />
            <DashboardStatisticsCard 
              title="Completed Today" 
              value={completedCount} 
              type="completed" 
              icon={<FiCheckSquare />} 
            />
          </div>

          {/* Workflow Tabs Filter */}
          <div className="bg-white p-2 rounded-2xl border border-gray-150 shadow-sm flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all', label: 'All Orders' },
              { id: 'New', label: 'New Alerts' },
              { id: 'Preparing', label: 'Preparing' },
              { id: 'Ready', label: 'Ready to Serve' },
              { id: 'Served', label: 'Served' },
              { id: 'Completed', label: 'Completed' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveWorkflowTab(tab.id)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap tracking-wide transition-all cursor-pointer ${
                  activeWorkflowTab === tab.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-gray-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Live Orders grid stream */}
          <div>
            <div className="flex items-center justify-between mb-5 px-1">
              <h3 className="font-bold text-gray-800 text-base">
                Showing {filteredOrders.length} Order{filteredOrders.length === 1 ? '' : 's'}
              </h3>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="bg-white border border-gray-150 p-16 text-center rounded-3xl flex flex-col items-center justify-center">
                <span className="text-4xl mb-4">🍽️</span>
                <p className="text-gray-500 text-sm font-bold">No orders found in this category.</p>
                <p className="text-gray-400 text-xs mt-1">Excellent! All orders have been cleared and served.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOrders.map(order => (
                  <OrderCard 
                    key={order.id} 
                    order={order} 
                    onStatusChange={handleStatusUpdate} 
                  />
                ))}
              </div>
            )}
          </div>

        </main>
        
      </div>
    </div>
  );
}
