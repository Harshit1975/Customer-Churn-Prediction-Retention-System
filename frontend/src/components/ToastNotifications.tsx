'use client';

import { useState, useEffect } from 'react';

type Toast = {
  id: number;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info';
};

export default function ToastNotifications() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    // Simulate real-world backend events firing off notifications
    const events = [
      { title: 'Model Retrained', message: 'XGBoost weights updated successfully.', type: 'success' as const },
      { title: 'Workflow Triggered', message: 'Discount email sent to 14 High-Risk users.', type: 'info' as const },
      { title: 'API Spike', message: 'Inference latency spiked above 120ms.', type: 'warning' as const },
      { title: 'Data Sync', message: 'Batch ingestion from Snowflake completed.', type: 'success' as const },
    ];

    const interval = setInterval(() => {
      // 30% chance to trigger a notification every 8 seconds
      if (Math.random() > 0.7) {
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        const newToast = { ...randomEvent, id: Date.now() };
        
        setToasts(prev => [...prev, newToast]);

        // Auto-dismiss after 5 seconds
        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== newToast.id));
        }, 5000);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-6 z-50 flex flex-col gap-3 w-80">
      {toasts.map(toast => (
        <div 
          key={toast.id} 
          className="bg-white border border-slate-200 shadow-xl rounded-lg p-4 flex items-start gap-3 animate-[slideIn_0.3s_ease-out]"
        >
          {toast.type === 'success' && (
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
          )}
          {toast.type === 'warning' && (
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
          )}
          {toast.type === 'info' && (
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          )}
          
          <div className="flex-1">
            <h4 className="text-sm font-bold text-slate-900">{toast.title}</h4>
            <p className="text-xs text-slate-500 mt-1">{toast.message}</p>
          </div>
          
          <button 
            onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
            className="text-slate-400 hover:text-slate-600"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      ))}
    </div>
  );
}
