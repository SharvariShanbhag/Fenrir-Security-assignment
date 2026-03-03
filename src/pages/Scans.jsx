import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const Scans = ({ isDark, toggleTheme }) => {
  const styles = {
    wrapper: isDark ? "bg-[#0F1117] text-white" : "bg-[#F9FAFB] text-gray-900",
    card: isDark ? "bg-[#161922] border-[#222630]" : "bg-white border-gray-200",
    label: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-[#222630]" : "border-gray-100"
  };

  const steps = [
    { name: 'Mapping', char: 'M' },
    { name: 'Testing', char: 'T' },
    { name: 'Validating', char: 'V' },
    { name: 'Reporting', char: 'R' }
  ];

  return (
    <div className={`flex min-h-screen transition-all duration-300 ${styles.wrapper}`}>
      <Sidebar isDark={isDark} />
      
      <main className="flex-1 ml-64">
        <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
        
        <div className="p-8 space-y-6 max-w-[1600px] mx-auto">
          <div className={`${styles.card} border rounded-2xl p-8 flex items-center justify-between shadow-sm`}>
            <div className="flex items-center gap-12">
              <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle 
                    cx="18" cy="18" r="16" 
                    fill="none" 
                    className={`${isDark ? 'stroke-gray-800' : 'stroke-gray-100'}`} 
                    strokeWidth="3" 
                  />
                  <circle 
                    cx="18" cy="18" r="16" 
                    fill="none" 
                    stroke="#0CC8A8" 
                    strokeWidth="3" 
                    strokeDasharray="25, 100" 
                    strokeLinecap="round"
                    className="animate-pulse"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black tracking-tighter">25%</span>
                  <span className="text-[7px] text-gray-400 uppercase font-black">Active</span>
                </div>
              </div>

              <div className="flex gap-10">
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 bg-[#0CC8A8] text-white rounded-full flex items-center justify-center mb-2 shadow-lg shadow-[#0CC8A8]/20 ring-4 ring-[#0CC8A8]/10">
                    <span className="text-lg">🔍</span>
                  </div>
                  <p className="text-[11px] font-black uppercase text-[#0CC8A8] tracking-widest">Spidering</p>
                </div>
                
                {steps.map((step) => (
                  <div key={step.name} className="flex flex-col items-center opacity-25 hover:opacity-40 transition-opacity cursor-not-allowed">
                    <div className={`w-11 h-11 border-2 rounded-full flex items-center justify-center mb-2 ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
                       <span className="text-xs font-black">{step.char}</span>
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-widest">{step.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-x-12 gap-y-5 text-[13px] border-l-2 pl-12 border-dashed dark:border-gray-800">
              <StatBlock label="Scan Type" value="Grey Box" styles={styles} />
              <StatBlock label="Targets" value="google.com" styles={styles} />
              <StatBlock label="Started At" value="Nov 22, 09:00AM" styles={styles} />
              <StatBlock label="Credentials" value="2 Active" styles={styles} />
              <StatBlock label="Files" value="Control.pdf" styles={styles} />
              <StatBlock label="Checklists" value="40/350" highlight styles={styles} />
            </div>
          </div>

          <div className={`${styles.card} border rounded-2xl overflow-hidden shadow-md flex flex-col h-[550px]`}>
            <div className={`px-6 py-0 border-b ${isDark ? 'border-[#222630]' : 'border-gray-100'} flex justify-between items-center bg-gray-50/30 dark:bg-[#1C202B]/50`}>
              <div className="flex gap-8 text-[12px] font-black uppercase tracking-wider">
                <button className="text-[#0CC8A8] border-b-2 border-[#0CC8A8] py-5">Activity Log</button>
                <button className="text-gray-400 hover:text-gray-300 py-5 transition-all">Verification Loops</button>
              </div>
              <div className="flex items-center gap-2.5 bg-[#0CC8A8]/10 px-4 py-1.5 rounded-full border border-[#0CC8A8]/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0CC8A8] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0CC8A8]"></span>
                </span>
                <span className="text-[10px] font-black text-[#0CC8A8] uppercase tracking-tighter">Live Session</span>
              </div>
            </div>

            <div className="flex flex-1 min-h-0">
              <div className="w-2/3 p-8 font-mono text-[13px] overflow-y-auto border-r dark:border-[#222630] space-y-4 bg-black/[0.02] dark:bg-white/[0.01]">
                <LogEntry time="09:00:00" msg="Initializing systematic penetration test on" target="helpdesk.democorp.com" />
                <LogEntry time="09:01:05" msg="Host discovery complete. Target is" status="ONLINE" color="text-green-500" />
                <div className="pl-6 border-l-2 border-[#0CC8A8]/20 py-1 my-2">
                  <p className="text-gray-500 italic text-xs leading-relaxed">
                    - Port 80: Apache/2.4.65 (Debian)<br/>
                    - Port 443: OpenSSL/3.0.13
                  </p>
                </div>
                <LogEntry time="09:03:12" msg="Potential leak found in JS comments:" highlight="TODO: Remove legacy test_admin credentials" color="text-orange-400" />
                <LogEntry time="09:04:45" msg="Attempting SQL injection payload on /api/v1/login..." />
              </div>

              <div className="w-1/3 p-6 bg-gray-50/10 dark:bg-[#0F1117]/30 space-y-4 overflow-y-auto">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-6 px-1">Critical Findings</p>
                <Finding severity="Critical" title="Blind SQLi in Auth Header" path="/api/v1/auth" type="red" styles={styles} />
                <Finding severity="High" title="Broken Access Control" path="/admin/settings" type="orange" styles={styles} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatBlock = ({ label, value, highlight, styles }) => (
  <div className="group cursor-default">
    <p className={`${styles.label} text-[10px] font-bold uppercase tracking-tight mb-0.5`}>{label}</p>
    <p className={`font-black ${highlight ? 'text-[#0CC8A8]' : ''}`}>{value}</p>
  </div>
);

const LogEntry = ({ time, msg, target, status, highlight, color }) => (
  <div className="flex gap-4 group">
    <span className="text-gray-500 select-none shrink-0 font-bold">[{time}]</span>
    <p className="leading-relaxed">
      {msg} {target && <span className="text-[#0CC8A8] underline cursor-pointer">{target}</span>}
      {status && <span className={`${color} font-black ml-1`}>{status}</span>}
      {highlight && <span className={`${color} bg-orange-500/5 px-1 rounded ml-1`}>"{highlight}"</span>}
    </p>
  </div>
);

const Finding = ({ severity, title, path, type, styles }) => {
  const themes = {
    red: "border-red-500/50 text-red-500 bg-red-500/5",
    orange: "border-orange-500/50 text-orange-500 bg-orange-500/5"
  };
  return (
    <div className={`${styles.card} p-5 rounded-2xl border-l-4 ${themes[type]} shadow-sm hover:translate-x-1.5 transition-all cursor-pointer group`}>
      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${themes[type]}`}>{severity}</span>
      <h5 className="font-black text-[13px] mt-3 group-hover:text-[#0CC8A8] transition-colors">{title}</h5>
      <p className="text-[10px] opacity-60 mt-1.5 font-mono truncate">{path}</p>
    </div>
  );
};

export default Scans;