'use client';

export default function AnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 my-8">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Geographic & Demographic Analytics</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Deep dive into churn distribution across regions and pricing tiers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Geographic Churn Map (Mock) */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">At-Risk Customers by Region</h2>
          <div className="relative w-full h-[300px] bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden">
            {/* Abstract USA Map representation */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-200 via-transparent to-transparent"></div>
            
            <div className="absolute top-1/4 left-1/4 group cursor-pointer">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-red-500 items-center justify-center text-[10px] text-white font-bold">W</span>
              </span>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-xs px-3 py-2 rounded shadow-lg whitespace-nowrap transition-opacity">
                West Coast: 14.2% Risk
              </div>
            </div>

            <div className="absolute top-1/2 right-1/4 group cursor-pointer">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-amber-500 items-center justify-center text-[10px] text-white font-bold">E</span>
              </span>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-xs px-3 py-2 rounded shadow-lg whitespace-nowrap transition-opacity">
                East Coast: 8.5% Risk
              </div>
            </div>

            <div className="absolute bottom-1/4 left-1/2 group cursor-pointer">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-emerald-500 items-center justify-center text-[10px] text-white font-bold">S</span>
              </span>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-xs px-3 py-2 rounded shadow-lg whitespace-nowrap transition-opacity">
                South: 3.1% Risk
              </div>
            </div>

            <p className="absolute bottom-4 right-4 text-xs font-mono text-slate-400">Live BI Engine</p>
          </div>
        </section>

        {/* Demographic Breakdown */}
        <section className="bg-slate-900 text-white rounded-xl shadow-lg border border-slate-800 p-8">
          <h2 className="text-xl font-bold mb-6">Churn by Plan Tier</h2>
          
          <div className="space-y-8 mt-8">
            <div className="flex items-center gap-4">
              <div className="w-20 text-right text-sm font-bold text-slate-400">Basic Tier</div>
              <div className="flex-1 bg-slate-800 h-6 rounded-full overflow-hidden flex">
                <div className="bg-red-500 h-full flex items-center px-2 text-[10px] font-bold" style={{ width: '45%' }}>12.4% Churn</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-20 text-right text-sm font-bold text-slate-400">Pro Tier</div>
              <div className="flex-1 bg-slate-800 h-6 rounded-full overflow-hidden flex">
                <div className="bg-amber-500 h-full flex items-center px-2 text-[10px] font-bold" style={{ width: '18%' }}>4.2% Churn</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-20 text-right text-sm font-bold text-slate-400">Enterprise</div>
              <div className="flex-1 bg-slate-800 h-6 rounded-full overflow-hidden flex">
                <div className="bg-emerald-500 h-full flex items-center px-2 text-[10px] font-bold" style={{ width: '5%' }}>0.8% Churn</div>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-400 border-t border-slate-700 mt-10 pt-4 leading-relaxed">
            Analysis reveals that Basic Tier users on the West Coast are experiencing the highest friction, likely due to recent server latency issues in that region.
          </p>
        </section>

      </div>
    </div>
  );
}
