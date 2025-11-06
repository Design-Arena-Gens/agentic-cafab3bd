'use client'

import { useState } from 'react'
import { Send, Sparkles, MessageSquare, Lightbulb, Wand2, Bot } from 'lucide-react'

const suggestions = [
  'How do I format JSON data?',
  'Convert this image to WebP',
  'Generate a secure password',
  'What color scheme works well?',
]

export default function AIAssistant() {
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (message.trim()) {
      setIsTyping(true)
      // Simulate AI response
      setTimeout(() => setIsTyping(false), 2000)
      setMessage('')
    }
  }

  return (
    <section id="ai" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 text-purple-700 text-sm font-medium mb-4">
            <Bot className="h-4 w-4" />
            <span>AI-Powered Assistant</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Meet Your{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Smart Assistant
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get instant help, recommendations, and smart suggestions powered by advanced AI
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Features */}
          <div className="space-y-8">
            {[
              {
                icon: Lightbulb,
                title: 'Smart Suggestions',
                description:
                  'Get intelligent recommendations based on your usage patterns and current task.',
                color: 'from-amber-400 to-orange-500',
              },
              {
                icon: Wand2,
                title: 'Auto-Complete',
                description:
                  'AI predicts and completes your inputs, saving you time and reducing errors.',
                color: 'from-blue-400 to-cyan-500',
              },
              {
                icon: MessageSquare,
                title: 'Natural Language',
                description:
                  'Just describe what you want in plain English and let AI handle the rest.',
                color: 'from-purple-400 to-pink-500',
              },
            ].map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="flex items-start space-x-4 group">
                  <div
                    className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Side - Chat Interface */}
          <div className="relative">
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl opacity-20"></div>

            {/* Chat Card */}
            <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">AI Assistant</h3>
                    <p className="text-purple-100 text-sm">Always here to help</p>
                  </div>
                  <div className="ml-auto flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white text-sm font-medium">Online</span>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-6 space-y-4 min-h-[300px] max-h-[400px] overflow-y-auto">
                {/* AI Message */}
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl rounded-tl-sm p-4 max-w-[80%]">
                    <p className="text-slate-700">
                      Hi! I'm your AI assistant. I can help you with any tool or answer
                      questions. What would you like to do today?
                    </p>
                  </div>
                </div>

                {/* Suggestions */}
                <div className="pl-11 space-y-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setMessage(suggestion)}
                      className="block w-full text-left px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-700 transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>

                {isTyping && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl rounded-tl-sm p-4">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.4s' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="border-t border-slate-200 p-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Ask me anything..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                  />
                  <button
                    onClick={handleSend}
                    className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
