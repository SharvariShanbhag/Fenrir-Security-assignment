import React, { useState, useMemo } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Plus, Search, Ban, AlertTriangle, Maximize } from 'lucide-react';

const Dashboard = ({ isDark, toggleTheme }) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const scans = [
    { id: 1, name: "Web App Servers", type: "Greybox", status: "Completed", progress: 100, v: [5, 12, 23, 18], last: "4d ago" },
    { id: 2, name: "API Gateway", type: "Greybox", status: "Completed", progress: 100, v: [5, 12, 23, 18], last: "4d ago" },
    { id: 3, name: "Cloud Storage", type: "Greybox", status: "Completed", progress: 100, v: [5, 12, 23, 18], last: "4d ago" },
    { id: 4, name: "User Auth", type: "Greybox", status: "Completed", progress: 100, v: [5, 12, 23, 18], last: "4d ago" },
    { id: 5, name: "Payment Portal", type: "Greybox", status: "Completed", progress: 100, v: [5, 12, 23, 18], last: "4d ago" },
    { id: 6, name: "Admin Dashboard", type: "Greybox", status: "Completed", progress: 100, v: [5, 12, 23, 18], last: "4d ago" },
    { id: 7, name: "Web App Servers", type: "Greybox", status: "Scheduled", progress: 100, v: [5, 12], last: "4d ago" },
    { id: 8, name: "Web App Servers", type: "Greybox", status: "Scheduled", progress: 100, v: [5, 12], last: "4d ago" },
    { id: 9, name: "IoT Devices", type: "Blackbox", status: "Failed", progress: 10, v: [2, 4, 8, 1], last: "3d ago" },
    { id: 10, name: "Temp Data", type: "Blackbox", status: "Failed", progress: 10, v: [2, 4, 8, 1], last: "3d ago" },
  ];

  const filteredItems = useMemo(() => {
    return scans.filter(item => {
      const matchText = item.name.toLowerCase().includes(query.toLowerCase());
      const matchStatus = filter === "All" || item.status === filter;
      return matchText && matchStatus;
    });
  }, [query, filter]);

  const styles = {
    mainWrapper: isDark ? 'bg-[#0F1117]' : 'bg-[#F9FAFB]',
    cardBase: isDark ? 'bg-[#161922] border-[#222630]' : 'bg-white border-gray-200',
    primaryText: isDark ? 'text-white' : 'text-[#1F2937]',
    secondaryText: isDark ? 'text-gray-400' : 'text-gray-500',
    headerRow: isDark ? 'bg-[#1C202B] text-gray-500' : 'bg-gray-50 text-gray-400',
    searchBox: isDark ? 'bg-[#1C202B] border-[#222630] text-white' : 'bg-white border-gray-200 text-black',
  };

  return (
    <div className={`flex min-h-screen transition-all duration-200 ${styles.mainWrapper}`}>
      <Sidebar isDark={isDark} />
      
      <main className="flex-1 ml-64">
        <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

        <div className="p-8 max-w-[1600px] mx-auto space-y-6">
          <div className={`flex items-center justify-between text-[13px] border-b ${isDark ? 'border-[#222630]' : 'border-gray-100'} pb-5`}>
            <div className="flex items-center gap-8">
              <p className={styles.secondaryText}>Org: <span className={`font-semibold ${styles.primaryText}`}>Project X</span></p>
              <p className={styles.secondaryText}>Owner: <span className={`font-semibold ${styles.primaryText}`}>Nammagiri</span></p>
              <p className={styles.secondaryText}>Total Scans: <span className={`font-semibold ${styles.primaryText}`}>100</span></p>
              <p className={styles.secondaryText}>Scheduled: <span className={`font-semibold ${styles.primaryText}`}>1000</span></p>
              <p className={styles.secondaryText}>Failed: <span className={`font-semibold ${styles.primaryText}`}>100</span></p>
            </div>
            <div className="flex items-center gap-2 text-[#0CC8A8] font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0CC8A8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0CC8A8]"></span>
              </span>
              Updated 10 mins ago
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Critical Severity" val="86" diff="+2% increase than yesterday" color="text-red-500" icon={<Ban size={18}/>} isDark={isDark} />
            <StatCard label="High Severity" val="16" diff="+0.9% increase than yesterday" color="text-orange-500" icon={<AlertTriangle size={18}/>} isDark={isDark} />
            <StatCard label="Medium Severity" val="26" diff="-0.9% decrease than yesterday" color="text-yellow-500" icon={<AlertTriangle size={18}/>} isDark={isDark} />
            <StatCard label="Low Severity" val="16" diff="+0.9% increase than yesterday" color="text-blue-500" icon={<Maximize size={18}/>} isDark={isDark} />
          </div>

          <div className={`${styles.cardBase} rounded-xl border shadow-sm transition-colors`}>
            <div className={`p-4 border-b ${isDark ? 'border-[#222630]' : 'border-gray-100'} flex flex-wrap gap-4 justify-between items-center`}>
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search vulnerability scans..." 
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg text-[13px] outline-none transition-all focus:ring-2 focus:ring-[#0CC8A8]/20 ${styles.searchBox}`} 
                />
              </div>
              
              <div className="flex items-center gap-3">
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className={`px-3 py-2 text-[13px] border rounded-lg outline-none appearance-none cursor-pointer ${styles.searchBox}`}
                >
                  <option value="All">All Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Failed">Failed</option>
                </select>
                <button className="px-5 py-2 text-[13px] font-semibold bg-[#0CC8A8] text-white rounded-lg flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all">
                  <Plus size={16}/> New scan
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`${styles.headerRow} text-[10px] uppercase tracking-wider`}>
                    <th className="px-6 py-4 font-bold">Scan Name</th>
                    <th className="px-6 py-4 font-bold">Type</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold">Progress</th>
                    <th className="px-6 py-4 font-bold">Vulnerabilities</th>
                    <th className="px-6 py-4 font-bold">Last Run</th>
                  </tr>
                </thead>
                <tbody className={`text-[13px] divide-y ${isDark ? 'divide-[#222630]' : 'divide-gray-100'}`}>
                  {filteredItems.map((row) => (
                    <tr key={row.id} className={`${isDark ? 'hover:bg-[#1C202B]' : 'hover:bg-gray-50/50'} transition-colors group`}>
                      <td className={`px-6 py-4 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{row.name}</td>
                      <td className={`px-6 py-4 ${styles.secondaryText}`}>{row.type}</td>
                      <td className="px-6 py-4">
                        <StatusBadge type={row.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-24 h-1.5 ${isDark ? 'bg-gray-800' : 'bg-gray-100'} rounded-full`}>
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${row.status === 'Failed' ? 'bg-red-400' : 'bg-[#0CC8A8]'}`} 
                              style={{ width: `${row.progress}%` }} 
                            />
                          </div>
                          <span className="font-bold tabular-nums">{row.progress}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1.5">
                          {row.v.map((count, i) => (
                            <VScore key={i} val={count} type={i} />
                          ))}
                        </div>
                      </td>
                      <td className={`px-6 py-4 ${styles.secondaryText}`}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ label, val, diff, color, icon, isDark }) => (
  <div className={`p-6 rounded-xl border transition-all hover:translate-y-[-2px] ${isDark ? 'bg-[#161922] border-[#222630]' : 'bg-white border-gray-100 shadow-sm'}`}>
    <div className={`float-right p-2.5 rounded-lg ${isDark ? 'bg-white/5' : 'bg-gray-50'} ${color}`}>
      {icon}
    </div>
    <p className="text-gray-400 text-[11px] font-bold uppercase tracking-tight mb-2">{label}</p>
    <div className="flex items-baseline gap-2">
      <span className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{val}</span>
      <span className={`${color} text-[10px] font-extrabold`}>{diff}</span>
    </div>
  </div>
);

const StatusBadge = ({ type }) => {
  const themes = {
    Completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    Scheduled: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    Failed: 'bg-red-500/10 text-red-500 border-red-500/20'
  };
  return (
    <span className={`px-2.5 py-0.5 rounded text-[10px] font-black border tracking-wide uppercase ${themes[type]}`}>
      {type}
    </span>
  );
};

const VScore = ({ val, type }) => {
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500'];
  return (
    <span className={`w-5 h-5 flex items-center justify-center rounded text-[10px] font-black text-white ${colors[type]}`}>
      {val}
    </span>
  );
};

export default Dashboard;