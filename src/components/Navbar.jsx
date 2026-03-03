import React from 'react';
import { ChevronRight, Sun, Moon } from 'lucide-react';

const Navbar = ({ isDark, onToggleTheme }) => {
  const ui = {
    header: isDark 
      ? "bg-[#161922] border-[#222630]" 
      : "bg-white border-gray-200",
    btnSecondary: isDark
      ? "border-gray-700 text-white hover:bg-gray-800"
      : "border-gray-200 text-black hover:bg-gray-50",
    themeToggle: isDark
      ? "border-gray-700 text-yellow-400 hover:bg-gray-800"
      : "border-gray-200 text-slate-600 hover:bg-gray-50",
    breadcrumb: "text-[13px] font-medium text-gray-500"
  };

  return (
    <header className={`h-16 flex items-center justify-between px-8 sticky top-0 z-50 w-full border-b transition-colors duration-200 ${ui.header}`}>
      <nav className={`flex items-center gap-2 whitespace-nowrap ${ui.breadcrumb}`}>
        <span className="cursor-pointer hover:underline">Scan</span> 
        <ChevronRight size={12} className="opacity-50" /> 
        <span className="cursor-pointer hover:underline">Private Assets</span> 
        <ChevronRight size={12} className="opacity-50" /> 
        <span className="text-[#0CC8A8] font-semibold">New Scan</span>
      </nav>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggleTheme}
          className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-all active:scale-95 ${ui.themeToggle}`}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button 
          className={`px-4 h-10 border rounded-lg font-semibold transition-all text-[13px] ${ui.btnSecondary}`}
        >
          Export Report
        </button>
        
        <button 
          className="px-4 h-10 bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg font-bold text-[13px] hover:bg-red-500/20 transition-all active:ring-2 active:ring-red-500/20"
        >
          Stop Scan
        </button>
      </div>
    </header>
  );
};

export default Navbar;