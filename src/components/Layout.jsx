import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Pill, 
  ShoppingCart, 
  BarChart3, 
  Bell, 
  Search, 
  User,
  Settings,
  Menu,
  X,
  Stethoscope,
  Truck,
  Users,
  ClipboardList,
  Wallet,
  UserCog,
  HelpCircle,
  FileText
} from 'lucide-react';

const SidebarSection = ({ title, children }) => (
  <div className="mt-6 px-4">
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-2">{title}</p>
    <div className="space-y-1">
      {children}
    </div>
  </div>
);

const Sidebar = ({ isOpen, toggle }) => {
  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
      <div className="flex flex-col h-full overflow-y-auto custom-scrollbar">
        <div className="flex items-center gap-3 px-6 py-8">
          <div className="bg-primary-600 p-2 rounded-xl text-white shadow-lg shadow-primary-200">
            <Stethoscope size={24} />
          </div>
          <span className="text-xl font-bold font-['Outfit'] text-slate-800 tracking-tight">Pharma<span className="text-primary-600">Sync</span></span>
        </div>

        <nav className="flex-1">
          <SidebarSection title="Dashboard">
            <NavLink
              to="/"
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => { if (window.innerWidth < 1024) toggle(); }}
            >
              <LayoutDashboard size={20} />
              Overview
            </NavLink>
          </SidebarSection>

          <SidebarSection title="Operations">
            <NavLink
              to="/medicines"
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => { if (window.innerWidth < 1024) toggle(); }}
            >
              <Pill size={20} />
              Inventory
            </NavLink>
            <NavLink
              to="/sales"
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => { if (window.innerWidth < 1024) toggle(); }}
            >
              <ShoppingCart size={20} />
              Sales Terminal
            </NavLink>
            <button className="sidebar-item w-full">
              <ClipboardList size={20} />
              Orders
            </button>
            <button className="sidebar-item w-full">
              <Truck size={20} />
              Suppliers
            </button>
          </SidebarSection>

          <SidebarSection title="Management">
            <button className="sidebar-item w-full">
              <Users size={20} />
              Customers
            </button>
            <button className="sidebar-item w-full">
              <Wallet size={20} />
              Expenses
            </button>
            <button className="sidebar-item w-full">
              <UserCog size={20} />
              Staff
            </button>
          </SidebarSection>

          <SidebarSection title="Analytics">
            <NavLink
              to="/reports"
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => { if (window.innerWidth < 1024) toggle(); }}
            >
              <BarChart3 size={20} />
              Reports
            </NavLink>
            <button className="sidebar-item w-full">
              <FileText size={20} />
              Invoices
            </button>
          </SidebarSection>
        </nav>

        <div className="p-4 mt-auto border-t border-slate-50">
          <div className="bg-primary-50/50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">System</p>
            <div className="space-y-1">
              <button className="sidebar-item w-full !py-2 !text-sm">
                <Settings size={18} /> Settings
              </button>
              <button className="sidebar-item w-full !py-2 !text-sm">
                <HelpCircle size={18} /> Help & Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden"
        >
          <Menu size={24} />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search medicines, orders..." 
            className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500 w-64 transition-all text-slate-800"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-px bg-slate-200 mx-1"></div>
        
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">Omer</p>
            <p className="text-[10px] font-medium text-slate-400 uppercase">Pharmacy Manager</p>
          </div>
          <div className="h-10 w-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-700 font-bold overflow-hidden border-2 border-white shadow-sm">
            <User size={24} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar isOpen={isSidebarOpen} toggle={toggleSidebar} />
      
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden" 
          onClick={toggleSidebar}
        ></div>
      )}

      <div className="flex-1 flex flex-col lg:ml-64 transition-all duration-300">
        <Header toggleSidebar={toggleSidebar} />
        <main className="p-6 md:p-8 flex-1">
          <Outlet />
        </main>
        
        <footer className="px-8 py-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-white">
          <p className="text-sm text-slate-500 font-medium">
            &copy; 2026 PharmaSync. All rights reserved.
          </p>
          <div className="bg-primary-50 px-4 py-2 rounded-full border border-primary-100">
            <p className="text-xs text-primary-700 font-medium italic">
              "We built a smart pharmacy management solution that helps pharmacies track medicines, monitor expiry dates, manage stock, and handle daily sales efficiently."
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
