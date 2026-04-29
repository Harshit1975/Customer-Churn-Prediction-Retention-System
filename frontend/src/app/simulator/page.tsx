'use client';

import { useState, useEffect } from 'react';

export default function SimulatorPage() {
  const [inputs, setInputs] = useState({
    tenure: 12,
    supportTickets: 2,
    activeDays: 14,
    monthlyCharges: 89,
    contractLength: 'Month-to-month',
    discountApplied: 'No'
  });

  const [prediction, setPrediction] = useState({
    probability: 65,
    riskLevel: 'High',
    revenueAtRisk: 89,
    recommendation: 'Immediate action required. Offer a discount and resolve open tickets.'
  });

  const [isLoading, setIsLoading] = useState(false);

  // Simulated API call for the ML model prediction
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      // Very basic mock logic for the simulator
      let prob = 50;
      
      if (inputs.contractLength === 'Two year') prob -= 30;
      if (inputs.contractLength === 'One year') prob -= 15;
      
      if (inputs.discountApplied === 'Yes') prob -= 20;
      
      prob += (inputs.supportTickets * 8);
      prob -= (inputs.activeDays * 1.5);
      prob += (inputs.monthlyCharges > 100 ? 10 : 0);
      prob -= (inputs.tenure * 0.5);

      // Clamp between 2 and 98
      prob = Math.max(2, Math.min(98, prob));
      
      let risk = 'Low';
      let rec = 'No immediate action required. Customer is stable.';
      if (prob > 70) {
        risk = 'Critical';
        rec = 'High flight risk! Trigger executive callback and offer 20% discount.';
      } else if (prob > 40) {
        risk = 'Medium';
        rec = 'Monitor usage. Consider a check-in email from Customer Success.';
      }

      setPrediction({
        probability: Math.round(prob),
        riskLevel: risk,
        revenueAtRisk: Math.round(inputs.monthlyCharges * (prob/100)),
        recommendation: rec
      });
      setIsLoading(false);
    }, 600); // 600ms network delay simulation

    return () => clearTimeout(timer);
  }, [inputs]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: name === 'contractLength' || name === 'discountApplied' ? value : Number(value)
    }));
  };

  return (
    <div className="max-w-7xl mx-auto p-6 my-8 space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">"What-If" Churn Simulator</h1>
        <p className="text-slate-500 text-lg max-w-3xl">
          Tweak customer parameters to see how retention interventions (like applying discounts or resolving tickets) 
          affect the ML model's churn probability in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Input Panel */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
            Customer Data Sandbox
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tenure (Months)</label>
                <div className="flex items-center gap-4">
                  <input type="range" name="tenure" min="1" max="72" value={inputs.tenure} onChange={handleChange} className="w-full accent-blue-600" />
                  <span className="font-mono bg-slate-100 px-2 py-1 rounded text-sm w-12 text-center">{inputs.tenure}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Open Support Tickets</label>
                <div className="flex items-center gap-4">
                  <input type="range" name="supportTickets" min="0" max="10" value={inputs.supportTickets} onChange={handleChange} className="w-full accent-blue-600" />
                  <span className="font-mono bg-slate-100 px-2 py-1 rounded text-sm w-12 text-center">{inputs.supportTickets}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Active Days (Last 30 days)</label>
                <div className="flex items-center gap-4">
                  <input type="range" name="activeDays" min="0" max="30" value={inputs.activeDays} onChange={handleChange} className="w-full accent-blue-600" />
                  <span className="font-mono bg-slate-100 px-2 py-1 rounded text-sm w-12 text-center">{inputs.activeDays}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Monthly Charges ($)</label>
                <div className="flex items-center gap-4">
                  <input type="range" name="monthlyCharges" min="10" max="250" value={inputs.monthlyCharges} onChange={handleChange} className="w-full accent-blue-600" />
                  <span className="font-mono bg-slate-100 px-2 py-1 rounded text-sm w-12 text-center">${inputs.monthlyCharges}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Contract Length</label>
                <select name="contractLength" value={inputs.contractLength} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                  <option>Month-to-month</option>
                  <option>One year</option>
                  <option>Two year</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Apply Special Discount?</label>
                <select name="discountApplied" value={inputs.discountApplied} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-8 text-white flex flex-col relative overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          )}
          
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            ML Prediction
          </h2>

          <div className="flex-1 flex flex-col justify-center items-center py-6">
            <div className="relative">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
                <circle 
                  cx="80" cy="80" r="70" 
                  stroke="currentColor" 
                  strokeWidth="12" 
                  fill="transparent" 
                  strokeDasharray="439.8" 
                  strokeDashoffset={439.8 - (439.8 * prediction.probability) / 100}
                  className={`transition-all duration-1000 ease-out ${
                    prediction.probability > 70 ? 'text-red-500' : 
                    prediction.probability > 40 ? 'text-amber-500' : 
                    'text-emerald-500'
                  }`} 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black">{prediction.probability}%</span>
                <span className="text-xs text-slate-400 uppercase tracking-widest mt-1">Churn Risk</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mt-4">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
              <span className="text-slate-400 text-sm">Revenue At Risk</span>
              <span className="text-2xl font-mono font-bold text-red-400">${prediction.revenueAtRisk}/mo</span>
            </div>
            
            <div className="bg-blue-900/20 border border-blue-800/50 p-4 rounded-xl">
              <span className="block text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">AI Recommendation</span>
              <p className="text-sm text-blue-100 leading-relaxed">{prediction.recommendation}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
