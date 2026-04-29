'use client';

import { useState } from 'react';

export default function BatchPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleUpload = () => {
    setIsProcessing(true);
    setCompleted(false);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setCompleted(true);
          return 100;
        }
        return p + Math.floor(Math.random() * 15) + 5;
      });
    }, 400);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 my-8">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Batch Prediction Pipeline</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Upload large customer datasets for bulk ML inference.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center hover:bg-slate-50 transition-colors">
          <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Upload Customer Data (.csv or .parquet)</h3>
          <p className="text-slate-500 mb-6 text-sm">Drag and drop your weekly billing database exports here.</p>
          <button 
            onClick={handleUpload}
            disabled={isProcessing}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-blue-700 disabled:opacity-50"
          >
            {isProcessing ? 'Processing...' : 'Simulate Batch Upload (10,000 rows)'}
          </button>
        </div>

        {isProcessing && (
          <div className="mt-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
              <span>Running XGBoost Distributed Inference...</span>
              <span>{Math.min(progress, 100)}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-4">
              <div className="bg-blue-600 h-4 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-xs text-slate-400 mt-2 font-mono">FastAPI Worker 1: processing chunk_id 924...</p>
          </div>
        )}

        {completed && (
          <div className="mt-8 bg-emerald-50 border border-emerald-200 p-6 rounded-xl text-emerald-800">
            <div className="flex items-center gap-3 mb-4">
              <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              <h3 className="font-bold text-lg">Batch Processing Complete</h3>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6 text-center">
              <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                <div className="text-xs text-emerald-600 font-bold uppercase">Rows Scored</div>
                <div className="text-2xl font-black">10,000</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                <div className="text-xs text-emerald-600 font-bold uppercase">High Risk Found</div>
                <div className="text-2xl font-black text-red-600">412</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                <div className="text-xs text-emerald-600 font-bold uppercase">Processing Time</div>
                <div className="text-2xl font-black">1.2s</div>
              </div>
            </div>
            <button className="w-full bg-emerald-600 text-white px-4 py-3 rounded-lg font-bold hover:bg-emerald-700 transition">
              Download Predictions (.csv)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
