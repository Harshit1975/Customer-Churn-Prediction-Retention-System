'use client';

export default function DarkModeToggle() {
  return (
    <button 
      onClick={() => document.documentElement.classList.toggle('dark-override')}
      className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
      title="Toggle Dark Mode"
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    </button>
  );
}
