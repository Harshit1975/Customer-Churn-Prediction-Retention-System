'use client';

import { useEffect, useState } from 'react';
import LiveSimulator from '@/components/LiveSimulator';
import AICopilot from '@/components/AICopilot';

export default function Home() {
  // Real-time KPI simulation
  const [kpis, setKpis] = useState({
    activeCustomers: 142304,
    activeCustomersTrend: 2.4,
    churnRate: 4.21,
    mrr: 124500,
    retentionRate: 95.79
  });

  const [history, setHistory] = useState<number[]>(Array(20).fill(4.21));

  useEffect(() => {
    // Simulate real-time fluctuating metrics
    const interval = setInterval(() => {
      setKpis(prev => {
        const nextChurn = Math.max(0, prev.churnRate + (Math.random() * 0.04 - 0.02));
        setHistory(h => [...h.slice(1), nextChurn]);
        return {
          activeCustomers: prev.activeCustomers + Math.floor(Math.random() * 5) - 2,
          activeCustomersTrend: Number((Math.random() * 0.5 + 2).toFixed(1)),
          churnRate: nextChurn,
          mrr: prev.mrr + Math.floor(Math.random() * 500) - 200,
          retentionRate: Math.min(100, prev.retentionRate + (Math.random() * 0.04 - 0.02))
        };
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Compute live SVG path
  const minChurn = 4.0;
  const maxChurn = 4.5;
  const points = history.map((val, i) => {
    const x = (i / (history.length - 1)) * 100;
    const normalizedY = Math.max(0, Math.min(100, ((val - minChurn) / (maxChurn - minChurn)) * 100));
    const y = 100 - normalizedY;
    return `${x},${y}`;
  });
  const linePath = `M ${points.join(' L ')}`;
  const areaPath = `${linePath} L 100,100 L 0,100 Z`;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-12 my-8">
      
      {/* Global Status & Live Chart */}
      <section className="bg-slate-900 rounded-2xl shadow-lg border border-slate-800 overflow-hidden text-white mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-4">
          
          {/* Status Column */}
          <div className="p-8 border-b lg:border-b-0 lg:border-r border-slate-700 bg-slate-800/30 flex flex-col justify-center">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-slate-400 text-sm font-bold uppercase tracking-wider">System Status</h2>
              <button className="text-xs bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded text-slate-300">Export Report</button>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <span className="relative flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
              </span>
              <span className="text-2xl font-black text-white">Online & Active</span>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-slate-400 text-xs uppercase mb-1">Monitored Customers</p>
                <p className="text-xl font-bold font-mono text-white transition-all">{kpis.activeCustomers.toLocaleString('en-US')}</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs uppercase mb-1">Total Revenue Protected</p>
                <p className="text-xl font-bold font-mono text-emerald-400 transition-all">${(kpis.activeCustomers * 59).toLocaleString('en-US')}</p>
              </div>
            </div>
          </div>

          {/* Live Trend Chart */}
          <div className="p-8 lg:col-span-3 flex flex-col relative">
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <h2 className="text-xl font-bold text-white">Live Global Churn Risk</h2>
                <p className="text-slate-400 text-sm mt-1">Real-time aggregate risk score across all active sessions.</p>
              </div>
              <div className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700 transition-colors duration-500" style={{ borderColor: kpis.churnRate > 4.3 ? '#ef4444' : '#334155' }}>
                <span className={`text-xs font-mono font-bold transition-colors ${kpis.churnRate > 4.3 ? 'text-red-400' : 'text-amber-400'}`}>
                  Index: {kpis.churnRate.toFixed(2)}%
                </span>
              </div>
            </div>
            
            <div className="flex-1 relative w-full h-[150px] overflow-hidden mt-4">
              {/* Actual Live Data Chart */}
              <div className="absolute inset-0 border-b border-l border-slate-700">
                <svg className="w-full h-full text-blue-500 preserve-3d transition-all duration-1000 ease-linear" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Fill Area */}
                  <path 
                    d={areaPath}
                    fill="url(#gradient)"
                    className="transition-all duration-1000 ease-linear"
                  />
                  {/* Stroke Line */}
                  <path 
                    d={linePath}
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    className="transition-all duration-1000 ease-linear"
                  />
                </svg>
                {/* Horizontal grid lines */}
                <div className="absolute top-1/4 w-full border-t border-slate-800/50"></div>
                <div className="absolute top-1/2 w-full border-t border-slate-800/50"></div>
                <div className="absolute top-3/4 w-full border-t border-slate-800/50"></div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Legacy KPIs (Reformatted) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase">Daily API Calls</p>
            <p className="text-2xl font-black text-slate-900 mt-1">1.2M</p>
          </div>
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase">Avg Latency</p>
            <p className="text-2xl font-black text-slate-900 mt-1">45ms</p>
          </div>
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase">At-Risk MRR</p>
            <p className="text-2xl font-black text-red-500 mt-1 transition-all">${Math.floor(kpis.activeCustomers * 59 * (kpis.churnRate / 100)).toLocaleString('en-US')}</p>
          </div>
          <div className="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase">Retention Ops</p>
            <p className="text-2xl font-black text-slate-900 mt-1">Active</p>
          </div>
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
        </div>
      </div>

      {/* Live Simulation Section */}
      <section id="simulation">
        <LiveSimulator />
      </section>

      {/* Real-Time Operational Stream */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[500px]">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-900 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-white">Live Global Event Stream</h2>
            <p className="text-xs text-slate-400">Streaming customer interactions & automated retention actions</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-mono text-slate-300">Live Simulation Active</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-0 m-0 bg-slate-50 relative">
          <LiveEventStream />
        </div>
      </section>

      <AICopilot />
    </div>
  );
}

// Sub-component to handle the dynamic event stream logic
function LiveEventStream() {
  const [events, setEvents] = useState([
    { id: 1, time: 'Just now', type: 'system', text: 'XGBoost Inference Engine initialized.', cust: 'SYSTEM' },
    { id: 2, time: '2s ago', type: 'safe', text: 'Customer completed onboarding.', cust: 'CUST-1029' }
  ]);

  useEffect(() => {
    const templates = [
      { type: 'danger', text: 'Autopay disabled. Model detected +18% risk spike.' },
      { type: 'warning', text: 'Support ticket SLA breached (Wait time > 24hrs).' },
      { type: 'action', text: 'Auto-triggered "Plan Right-Size" email workflow.' },
      { type: 'safe', text: 'Customer successfully renewed annual contract.' },
      { type: 'warning', text: 'NPS Score dropped from 8 to 4.' },
      { type: 'danger', text: 'Login streak broken. 0 active days this week.' },
      { type: 'action', text: 'Retention Ops assigned priority callback task.' }
    ];

    let counter = 3;
    const interval = setInterval(() => {
      const randomEvent = templates[Math.floor(Math.random() * templates.length)];
      const newEvent = {
        id: counter++,
        time: 'Just now',
        type: randomEvent.type,
        text: randomEvent.text,
        cust: `CUST-${Math.floor(1000 + Math.random() * 9000)}`
      };
      
      setEvents(prev => {
        // Update "time" strings of existing events for realism
        const updated = prev.map((e, idx) => ({ ...e, time: `${(idx + 1) * 3}s ago` }));
        return [newEvent, ...updated].slice(0, 15); // Keep last 15
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <ul className="divide-y divide-slate-200">
      {events.map((ev) => (
        <li key={ev.id} className="px-6 py-4 bg-white animate-[fadeIn_0.5s_ease-out]">
          <div className="flex items-start gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1
              ${ev.type === 'danger' ? 'bg-red-100 text-red-600' : 
                ev.type === 'warning' ? 'bg-amber-100 text-amber-600' : 
                ev.type === 'action' ? 'bg-blue-100 text-blue-600' : 
                'bg-emerald-100 text-emerald-600'}`}>
              {ev.type === 'danger' ? <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg> :
               ev.type === 'warning' ? <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> :
               ev.type === 'action' ? <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> :
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">{ev.text}</p>
              <p className="text-xs font-mono text-slate-500 mt-1">Target: {ev.cust}</p>
            </div>
            <span className="text-xs text-slate-400 ml-auto font-mono whitespace-nowrap">{ev.time}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
