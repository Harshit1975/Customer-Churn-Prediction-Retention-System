'use client';

export default function InsightsPage() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 my-8">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Explainable AI (XAI)</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Understanding the "Why" behind the XGBoost predictions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* SHAP Values */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Global Feature Importance (SHAP)</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 font-semibold">Support Intensity (Tickets / Month)</span>
                <span className="font-mono text-red-600">28.4%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3">
                <div className="bg-red-500 h-3 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-slate-500 mt-1">Customers with &gt;3 unresolved tickets have a 4x higher churn rate.</p>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 font-semibold">Customer Tenure</span>
                <span className="font-mono text-amber-600">22.1%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3">
                <div className="bg-amber-500 h-3 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <p className="text-xs text-slate-500 mt-1">The first 6 months are highly volatile. Loyalty stabilizes after 1 year.</p>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 font-semibold">Autopay Enrollment</span>
                <span className="font-mono text-blue-600">18.7%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <p className="text-xs text-slate-500 mt-1">Manual payments increase passive churn due to expired credit cards.</p>
            </div>
          </div>
        </section>

        {/* Model Metrics */}
        <section className="bg-slate-900 text-white rounded-xl shadow-lg border border-slate-800 p-8">
          <h2 className="text-xl font-bold mb-6">Model Performance Calibration</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-800 p-4 rounded-lg">
              <span className="text-slate-400 text-sm block mb-1">PR-AUC Score</span>
              <span className="text-3xl font-bold text-emerald-400">0.92</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg">
              <span className="text-slate-400 text-sm block mb-1">ROC-AUC Score</span>
              <span className="text-3xl font-bold text-blue-400">0.96</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg">
              <span className="text-slate-400 text-sm block mb-1">Precision (High Risk)</span>
              <span className="text-3xl font-bold text-amber-400">89%</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg">
              <span className="text-slate-400 text-sm block mb-1">Recall (High Risk)</span>
              <span className="text-3xl font-bold text-purple-400">81%</span>
            </div>
          </div>
          <p className="text-sm text-slate-400 border-t border-slate-700 pt-4 leading-relaxed">
            The model was optimized using <strong>Optuna</strong> to maximize PR-AUC, prioritizing Precision over Recall. This ensures our retention budget isn't wasted on False Positives (safe customers falsely marked as at-risk).
          </p>
        </section>
      </div>

      {/* MLOps Data Drift Monitor */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mt-8">
        <div className="flex items-center justify-between mb-6 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Production Model Health & Data Drift</h2>
            <p className="text-sm text-slate-500">Live monitoring of incoming telemetry vs training baseline.</p>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded border border-amber-200">
            <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            <span className="text-sm font-bold text-amber-700 uppercase tracking-wider">Warning: Drift Detected</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase">Feature</span>
            <p className="font-mono text-slate-900 font-bold mt-1">support_tickets</p>
            <div className="mt-4 flex justify-between items-end">
              <div>
                <p className="text-xs text-slate-400">Baseline Mean</p>
                <p className="font-bold text-slate-700">1.2</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-amber-600 font-bold">Current Mean</p>
                <p className="font-bold text-amber-600 text-lg">2.8 <span className="text-xs">(+133%)</span></p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase">Feature</span>
            <p className="font-mono text-slate-900 font-bold mt-1">monthly_usage_hours</p>
            <div className="mt-4 flex justify-between items-end">
              <div>
                <p className="text-xs text-slate-400">Baseline Mean</p>
                <p className="font-bold text-slate-700">45.5</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-emerald-600 font-bold">Current Mean</p>
                <p className="font-bold text-emerald-600 text-lg">46.1 <span className="text-xs">(+1%)</span></p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center p-4 bg-slate-900 rounded-lg text-center">
            <p className="text-slate-300 text-sm mb-4">Support ticket distribution has shifted significantly from the training data. Model calibration may degrade.</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition-colors w-full">
              Trigger Model Retraining
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
