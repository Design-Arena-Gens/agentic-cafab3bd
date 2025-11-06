'use client'

import {
  Zap,
  Shield,
  Sparkles,
  Globe,
  Cloud,
  TrendingUp,
  CheckCircle,
  Rocket,
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Optimized for speed with edge computing and smart caching. Tools load instantly.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description:
      'All processing happens in your browser. Your data never leaves your device.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description:
      'Smart suggestions and auto-complete powered by advanced machine learning.',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: Globe,
    title: 'Always Available',
    description:
      '99.9% uptime guaranteed. Access your tools anytime, anywhere in the world.',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Sync',
    description:
      'Save your preferences and history across devices with encrypted cloud storage.',
    color: 'from-indigo-400 to-purple-500',
  },
  {
    icon: TrendingUp,
    title: 'Regular Updates',
    description:
      'New tools and features added weekly. Always improving based on user feedback.',
    color: 'from-rose-400 to-red-500',
  },
]

const benefits = [
  'No registration required',
  'Completely free forever',
  'Mobile-optimized interface',
  'Dark mode support',
  'Keyboard shortcuts',
  'Export in multiple formats',
  'Real-time collaboration',
  'API access available',
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-primary-50">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-secondary-50 border border-secondary-200 text-secondary-700 text-sm font-medium mb-4">
            <Rocket className="h-4 w-4" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Built for{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Performance
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Enterprise-grade tools with consumer-friendly design. Experience the difference.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div
                  className={`mb-5 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg`}
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-secondary-500/0 group-hover:from-primary-500/5 group-hover:to-secondary-500/5 transition-all pointer-events-none"></div>
              </div>
            )
          })}
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 sm:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Side */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Everything You Need,{' '}
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  Nothing You Don't
                </span>
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                We've thought of everything so you don't have to. Our platform combines
                power with simplicity to deliver the best user experience.
              </p>
            </div>

            {/* Right Side - Benefits List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start space-x-3 p-4 rounded-xl bg-gradient-to-br from-slate-50 to-primary-50 hover:from-primary-50 hover:to-secondary-50 transition-all duration-200"
                >
                  <CheckCircle className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200">
              Start Using Tools
            </button>
            <button className="px-8 py-4 bg-white text-slate-700 border-2 border-slate-300 rounded-xl font-semibold text-lg hover:border-primary-400 hover:text-primary-600 transition-all duration-200">
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
