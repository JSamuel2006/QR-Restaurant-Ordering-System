import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiClock, FiTrendingUp, FiActivity, FiCheckSquare, FiAlertCircle, 
  FiArrowRight, FiMenu, FiHome, FiSettings, FiLogOut 
} from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';

// Sidebar Component
export function Sidebar({ activeTab, onTabChange, onBackToMenu }) {
  const menuItems = [
    { id: 'all', label: 'All Orders', countKey: 'all' },
    { id: 'New', label: 'Live Orders (New)', countKey: 'New' },
    { id: 'Preparing', label: 'Preparing', countKey: 'Preparing' },
    { id: 'Ready', label: 'Ready to Serve', countKey: 'Ready' },
    { id: 'Completed', label: 'Completed Orders', countKey: 'Completed' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen flex flex-col justify-between border-r border-slate-800 shadow-xl flex-shrink-0 z-30">
      <div>
        {/* Logo Branding */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <FaLeaf className="text-lg" />
          </div>
          <div>
            <h1 className="font-sans font-bold text-base text-white leading-tight">
              The Green <span className="text-secondary">Olive</span>
            </h1>
            <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Kitchen Admin</p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider px-3 mb-2">Order Workflow</div>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-primary text-white shadow-md shadow-primary/10'
                  : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}

          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider px-3 mt-6 mb-2">Navigation</div>
          <button
            onClick={onBackToMenu}
            className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-all duration-200 cursor-pointer text-left"
          >
            <FiHome className="text-sm" />
            <span>Go to Dine-In Menu</span>
          </button>
        </nav>
      </div>

      {/* Bottom Profile / Utility */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 py-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white shadow-inner">
            CH
          </div>
          <div>
            <p className="text-xs font-bold text-white">Chef Ramaswamy</p>
            <p className="text-[10px] text-slate-500">Head Chef</p>
          </div>
        </div>
        
        <button
          onClick={onBackToMenu}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-all duration-200 cursor-pointer"
        >
          <FiLogOut className="text-sm" />
          <span>Exit Dashboard</span>
        </button>
      </div>
    </aside>
  );
}

// StatsCard Component
export function DashboardStatisticsCard({ title, value, type, icon }) {
  const getColors = () => {
    switch (type) {
      case 'active':
        return { bg: 'bg-blue-50 text-blue-600', border: 'border-blue-100', accent: 'blue' };
      case 'preparing':
        return { bg: 'bg-orange-50 text-orange-600', border: 'border-orange-100', accent: 'orange' };
      case 'ready':
        return { bg: 'bg-green-50 text-green-600', border: 'border-green-100', accent: 'green' };
      case 'completed':
        return { bg: 'bg-purple-50 text-purple-600', border: 'border-purple-100', accent: 'purple' };
      default:
        return { bg: 'bg-gray-50 text-gray-600', border: 'border-gray-100', accent: 'gray' };
    }
  };

  const colors = getColors();

  return (
    <div className={`bg-white p-5 rounded-2xl border ${colors.border} shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow duration-300`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${colors.bg}`}>
        {icon}
      </div>
      <div>
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</h4>
        <p className="text-2xl font-extrabold text-gray-900 mt-1">{value}</p>
      </div>
    </div>
  );
}

// OrderCard Component
export function OrderCard({ order, onStatusChange }) {
  const { id, tableNumber, time, items, status, specialInstructions, total } = order;

  const getStatusBadge = () => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800 border-blue-200 animate-pulse';
      case 'Preparing':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Ready':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Served':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Completed':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3.5">
          <div>
            <span className="text-xs font-semibold text-gray-400 block">Dine-In Order</span>
            <h4 className="text-lg font-bold text-gray-800">Table {tableNumber}</h4>
          </div>
          <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border uppercase tracking-wider ${getStatusBadge()}`}>
            {status}
          </span>
        </div>

        {/* Order Details */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4 font-semibold">
          <span>ID: {id}</span>
          <span className="flex items-center gap-1"><FiClock /> {time}</span>
        </div>

        {/* Dishes List */}
        <div className="space-y-2.5 mb-4 max-h-48 overflow-y-auto no-scrollbar">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm bg-bg-light px-3 py-2 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-sm border ${
                  item.veg ? 'border-green-600 bg-green-500' : 'border-red-600 bg-red-500'
                }`}></span>
                <span className="font-bold text-gray-900">{item.name}</span>
              </div>
              <span className="text-xs font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                x{item.quantity}
              </span>
            </div>
          ))}
        </div>

        {/* Special Instructions */}
        {specialInstructions && (
          <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl text-xs text-amber-800 mb-4">
            <p className="font-bold flex items-center gap-1.5 mb-0.5"><FiAlertCircle /> Chef Note:</p>
            <p className="font-medium leading-relaxed">{specialInstructions}</p>
          </div>
        )}
      </div>

      {/* Pricing and Action Buttons */}
      <div className="mt-auto pt-3.5 border-t border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs text-gray-400 font-semibold uppercase">Total Billing</span>
          <span className="text-base font-extrabold text-gray-900">₹{total}</span>
        </div>

        {/* Status Transition Action Buttons */}
        <div className="flex flex-col gap-2">
          {status === 'New' && (
            <button
              onClick={() => onStatusChange(id, 'Preparing')}
              className="w-full py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-all duration-200 cursor-pointer shadow-sm shadow-blue-100"
            >
              Accept Order
            </button>
          )}
          {status === 'Preparing' && (
            <button
              onClick={() => onStatusChange(id, 'Ready')}
              className="w-full py-2.5 bg-orange-500 text-white text-xs font-bold rounded-xl hover:bg-orange-600 transition-all duration-200 cursor-pointer shadow-sm shadow-orange-100"
            >
              Mark Ready
            </button>
          )}
          {status === 'Ready' && (
            <button
              onClick={() => onStatusChange(id, 'Served')}
              className="w-full py-2.5 bg-green-600 text-white text-xs font-bold rounded-xl hover:bg-green-700 transition-all duration-200 cursor-pointer shadow-sm shadow-green-100"
            >
              Mark Served
            </button>
          )}
          {status === 'Served' && (
            <button
              onClick={() => onStatusChange(id, 'Completed')}
              className="w-full py-2.5 bg-purple-600 text-white text-xs font-bold rounded-xl hover:bg-purple-700 transition-all duration-200 cursor-pointer shadow-sm shadow-purple-100"
            >
              Mark Complete & Archive
            </button>
          )}
          {status === 'Completed' && (
            <span className="w-full py-2 bg-slate-50 text-slate-400 text-xs font-semibold rounded-xl inline-flex items-center justify-center gap-1.5 border border-slate-200">
              ✓ Order Completed
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// NotificationCard Component
export function NotificationCard({ msg, time, onClear }) {
  return (
    <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center justify-between shadow-sm animate-fadeIn">
      <div className="flex items-center gap-3">
        <span className="text-xl">🔔</span>
        <div>
          <p className="text-xs font-bold text-amber-900 leading-tight">{msg}</p>
          <span className="text-[10px] text-amber-500 mt-1 block">{time}</span>
        </div>
      </div>
      {onClear && (
        <button
          onClick={onClear}
          className="text-xs text-amber-700 hover:text-amber-900 font-bold uppercase tracking-wider cursor-pointer"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}
