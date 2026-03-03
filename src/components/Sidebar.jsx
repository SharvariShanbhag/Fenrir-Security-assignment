import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Box, 
  ShieldCheck, 
  Calendar, 
  Bell, 
  Settings, 
  HelpCircle, 
  ChevronRight 
} from 'lucide-react';

const Sidebar = ({ isDark }) => {
  const navGroups = {
    main: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
      { icon: Box, label: "Projects", path: "/projects" },
      { icon: ShieldCheck, label: "Scans", path: "/scans" },
      { icon: Calendar, label: "Schedule", path: "/schedule" },
    ],
    support: [
      { icon: Bell, label: "Notifications", path: "/notifications" },
      { icon: Settings, label: "Settings", path: "/settings" },
      { icon: HelpCircle, label: "Support", path: "/support" },
    ]
  };

  const styles = {
    container: isDark 
      ? "bg-[#161922] border-[#222630] text-white" 
      : "bg-white border-gray-200 text-gray-900",
    active: "bg-[#0CC8A8]/10 text-[#0CC8A8] font-bold",
    inactive: isDark ? "text-gray-400 hover:bg-[#1C202B]" : "text-gray-500 hover:bg-gray-50",
    footerBorder: isDark ? "border-[#222630]" : "border-gray-100"
  };

  return (
    <aside className={`w-64 ${styles.container} border-r flex flex-col fixed h-screen top-0 left-0 z-20 transition-colors duration-200`}>
      <div className="h-16 px-6 flex items-center gap-2 flex-shrink-0">
        <div className="w-6 h-6 bg-[#0CC8A8] rounded-full shadow-sm" />
        <span className="text-xl font-bold tracking-tighter select-none">aps</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
        {navGroups.main.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive ? styles.active : styles.inactive
              }`
            }
          >
            <item.icon size={18} className="flex-shrink-0" />
            <span className="text-[14px] leading-none">{item.label}</span>
          </NavLink>
        ))}
        
        <div className="pt-8 space-y-1">
          <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
            Support
          </p>
          {navGroups.support.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive ? styles.active : styles.inactive
                }`
              }
            >
              <item.icon size={18} className="flex-shrink-0" />
              <span className="text-[14px] leading-none">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <div className={`p-4 border-t ${styles.footerBorder} flex items-center justify-between hover:bg-black/5 transition-colors cursor-pointer group`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="User" 
              className="w-9 h-9 rounded-full bg-yellow-400 flex-shrink-0 object-cover" 
            />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#161922] rounded-full" />
          </div>
          <div className="min-w-0 overflow-hidden">
            <p className="text-[10px] text-gray-500 truncate font-medium">admin@edu.com</p>
            <p className="text-[13px] font-bold truncate">Security Lead</p>
          </div>
        </div>
        <ChevronRight size={14} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
      </div>
    </aside>
  );
};

export default Sidebar;