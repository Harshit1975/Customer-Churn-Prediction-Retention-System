import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import DarkModeToggle from '../components/DarkModeToggle'
import ToastNotifications from '../components/ToastNotifications'
import UserProfileDropdown from '../components/UserProfileDropdown'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ChurnSense | Customer Intelligence',
  description: 'AI-powered customer churn prediction and retention dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        <ToastNotifications />
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <div className="flex-shrink-0 flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-xl">C</div>
                  <span className="font-bold text-xl tracking-tight text-slate-900">ChurnSense</span>
                </div>
                <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                  <a href="/" className="border-blue-500 text-slate-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Dashboard
                  </a>
                  <a href="/analytics" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Analytics
                  </a>
                  <a href="/insights" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Model Insights
                  </a>
                  <a href="/batch" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Batch
                  </a>
                  <a href="/ops" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Operations
                  </a>
                  <a href="/simulator" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Simulator
                  </a>
                  <a href="/api-docs" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Developer API
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                
                {/* Search / Command Palette Mockup */}
                <div className="hidden md:flex items-center bg-slate-100 rounded-md px-3 py-1.5 text-sm text-slate-400 border border-slate-200">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  Search... <span className="ml-4 border border-slate-300 rounded px-1 text-[10px] bg-white">Ctrl+K</span>
                </div>

                <DarkModeToggle />
                
                {/* Notification Bell */}
                <button className="relative p-2 text-slate-400 hover:text-slate-900 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                {/* Interactive User Profile */}
                <UserProfileDropdown />

              </div>
            </div>
          </div>
        </nav>
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-white border-t border-slate-200 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
            <p>Customer Churn Prediction Model - Industry Level Project</p>
            <p className="mt-2">Built with Next.js, FastAPI, scikit-learn, and XGBoost.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
