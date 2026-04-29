'use client';

import { useState, useEffect } from 'react';

export default function LiveSimulator() {
  const [customer, setCustomer] = useState({
    billing_amount: 89.99,
    last_payment_days_ago: 5,
    plan_tier: "Pro",
    tenure_months: 12,
    monthly_usage_hours: 45.5,
    active_days: 20,
    login_count: 15,
    avg_session_min: 35,
    device_count: 2,
    add_on_count: 1,
    support_tickets: 0,
    sla_breaches: 0,
    promotions_redeemed: 1,
    email_opens: 4,
    email_clicks: 1,
    last_campaign_days_ago: 10,
    nps_score: 8,
    region: "East",
    is_autopay: true,
    is_discounted: false,
    has_family_bundle: false
  });

  const [prediction, setPrediction] = useState<{ churn_prob: number, segment: string, recommended_action: string } | null>(null);
  const [prevProb, setPrevProb] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPrediction = async () => {
      setLoading(true);
      try {
        const res = await fetch('http://localhost:8000/score', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customer)
        });
        if (res.ok) {
          const data = await res.json();
          setPrevProb(prediction?.churn_prob ?? data.churn_prob);
          setPrediction(data);
        }
      } catch (err) {
        console.error("API Error", err);
      }
      setLoading(false);
    };

    const timeoutId = setTimeout(fetchPrediction, 400); // debounce API calls
    return () => clearTimeout(timeoutId);
  }, [customer]);

  const handleChange = (field: string, value: any) => {
    setCustomer(prev => ({ ...prev, [field]: value }));
  };

  const getRiskColor = (prob: number) => {
    if (prob >= 0.5) return 'text-red-500';
    if (prob >= 0.25) return 'text-amber-500';
    return 'text-emerald-500';
  };

  const getBgRiskColor = (prob: number) => {
    if (prob >= 0.5) return 'bg-red-500';
    if (prob >= 0.25) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const probValue = prediction ? prediction.churn_prob * 100 : 0;
  const delta = prevProb !== null && prediction ? (prediction.churn_prob - prevProb) * 100 : 0;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            Interactive "What-If" Analysis
          </h2>
          <p className="text-slate-400 mt-1 text-sm">Tune customer telemetry parameters to see how the XGBoost engine reacts instantly.</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-mono text-slate-300">FastAPI Model Server Connected</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Controls Section */}
        <div className="flex-1 p-8 bg-slate-50 border-r border-slate-200">
          <div className="space-y-8">
            
            {/* Group 1: Engagement */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-2">Platform Engagement Metrics</h3>
              
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-semibold text-slate-700">Active Platform Days (Last 30 Days)</label>
                  <span className="text-sm font-mono font-medium text-blue-600">{customer.active_days} days</span>
                </div>
                <input type="range" min="0" max="30" value={customer.active_days} onChange={(e) => handleChange('active_days', Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-semibold text-slate-700">Total Session Hours (This Month)</label>
                  <span className="text-sm font-mono font-medium text-blue-600">{customer.monthly_usage_hours} hrs</span>
                </div>
                <input type="range" min="0" max="150" step="0.5" value={customer.monthly_usage_hours} onChange={(e) => handleChange('monthly_usage_hours', Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-sm font-semibold text-slate-700">Total Logins</label>
                    <span className="text-sm font-mono font-medium text-blue-600">{customer.login_count}</span>
                  </div>
                  <input type="range" min="0" max="60" value={customer.login_count} onChange={(e) => handleChange('login_count', Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-sm font-semibold text-slate-700">Devices Connected</label>
                    <span className="text-sm font-mono font-medium text-blue-600">{customer.device_count}</span>
                  </div>
                  <input type="range" min="1" max="5" value={customer.device_count} onChange={(e) => handleChange('device_count', Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
              </div>
            </div>

            {/* Group 2: Support & Friction */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-2">Customer Happiness & Support</h3>
              
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-semibold text-slate-700">Support Complaints Filed</label>
                  <span className="text-sm font-mono font-medium text-blue-600">{customer.support_tickets} complaints</span>
                </div>
                <input type="range" min="0" max="15" value={customer.support_tickets} onChange={(e) => handleChange('support_tickets', Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-semibold text-slate-700">Customer Rating (1 to 10)</label>
                  <span className="text-sm font-mono font-medium text-blue-600">{customer.nps_score} / 10</span>
                </div>
                <input type="range" min="1" max="10" value={customer.nps_score} onChange={(e) => handleChange('nps_score', Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>
            </div>

            {/* Group 3: Billing Toggles */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-2">Billing Details</h3>
              
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-semibold text-slate-700">Months as a Customer</label>
                  <span className="text-sm font-mono font-medium text-blue-600">{customer.tenure_months} months</span>
                </div>
                <input type="range" min="1" max="72" value={customer.tenure_months} onChange={(e) => handleChange('tenure_months', Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                <p className="text-xs text-slate-400 mt-1">Newer customers (under 6 months) are much more likely to cancel.</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                  <span className="text-sm font-semibold text-slate-700">Credit Card Autopay Enabled</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={customer.is_autopay} onChange={(e) => handleChange('is_autopay', e.target.checked)} className="sr-only peer" />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Output Section */}
        <div className="w-full lg:w-96 bg-white p-8 flex flex-col items-center justify-center relative">
          {loading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          <h3 className="text-slate-400 font-bold tracking-widest uppercase text-xs mb-8 text-center">XGBoost Risk Assessment</h3>
          
          <div className="relative w-56 h-56 mb-8">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                className={`${prediction ? getRiskColor(prediction.churn_prob) : 'text-slate-200'} transition-all duration-700 ease-out`}
                strokeDasharray={`${probValue}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center">
              <span className="text-5xl font-black text-slate-800 tracking-tighter">
                {probValue.toFixed(1)}<span className="text-2xl">%</span>
              </span>
              <div className="mt-1 flex items-center gap-1 font-mono text-xs">
                {delta !== 0 && (
                  <span className={delta > 0 ? 'text-red-500' : 'text-green-500'}>
                    {delta > 0 ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="w-full space-y-4">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl relative overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${prediction ? getBgRiskColor(prediction.churn_prob) : 'bg-slate-300'}`}></div>
              <span className="block text-slate-400 font-semibold text-xs mb-1 uppercase">Model Assigned Segment</span>
              <span className="font-bold text-slate-800 capitalize text-lg">{prediction?.segment || 'Loading...'} Risk Profile</span>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
              <span className="block text-blue-400 font-semibold text-xs mb-1 uppercase">Recommended Retention Action</span>
              <span className="font-bold text-blue-900 leading-tight block">{prediction?.recommended_action || 'Loading...'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
