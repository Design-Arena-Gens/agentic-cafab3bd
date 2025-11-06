'use client'

import { Search, TrendingUp, Sparkles } from 'lucide-react'

interface HeroProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export default function Hero({ searchQuery, setSearchQuery }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-sm font-medium animate-fade-in">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Tools Platform</span>
            <TrendingUp className="h-4 w-4" />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight animate-slide-up">
            Premium Tools for
            <br />
            <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600 bg-clip-text text-transparent">
              Modern Professionals
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
            Access 100+ powerful online tools with AI-powered features. Lightning-fast,
            privacy-focused, and always free. No sign-up required.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto animate-slide-up animation-delay-400">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative flex items-center bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <Search className="h-6 w-6 text-slate-400 ml-6" />
                <input
                  type="text"
                  placeholder="Search for any tool... (e.g., JSON formatter, image compressor)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-5 text-lg outline-none text-slate-700 placeholder-slate-400"
                />
                <button className="m-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200">
                  Search
                </button>
              </div>
            </div>

            {/* Popular searches */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-slate-500">Popular:</span>
              {['JSON Formatter', 'Image Compressor', 'PDF Converter', 'Color Picker', 'Code Beautifier'].map(
                (term) => (
                  <button
                    key={term}
                    onClick={() => setSearchQuery(term)}
                    className="px-4 py-1.5 bg-white hover:bg-slate-50 text-slate-600 rounded-lg border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition-all duration-200"
                  >
                    {term}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-12 animate-fade-in animation-delay-600">
            {[
              { label: 'Tools Available', value: '100+' },
              { label: 'Active Users', value: '500K+' },
              { label: 'Countries', value: '150+' },
              { label: 'Satisfaction', value: '99%' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </section>
  )
}
