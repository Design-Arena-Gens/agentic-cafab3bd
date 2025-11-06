'use client'

import { useState, useMemo } from 'react'
import {
  FileText,
  Image,
  Code,
  Calculator,
  Lock,
  Palette,
  FileCode,
  Download,
  Upload,
  Zap,
  Star,
  Clock,
  Sparkles,
  ChevronRight,
} from 'lucide-react'

interface Tool {
  id: string
  name: string
  description: string
  icon: any
  category: string
  popular: boolean
  aiPowered: boolean
}

const tools: Tool[] = [
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format and validate JSON with syntax highlighting',
    icon: FileCode,
    category: 'developer',
    popular: true,
    aiPowered: true,
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Compress images without losing quality',
    icon: Image,
    category: 'media',
    popular: true,
    aiPowered: true,
  },
  {
    id: 'code-beautifier',
    name: 'Code Beautifier',
    description: 'Beautify and format code in multiple languages',
    icon: Code,
    category: 'developer',
    popular: true,
    aiPowered: false,
  },
  {
    id: 'color-picker',
    name: 'Color Picker',
    description: 'Pick and convert colors between formats',
    icon: Palette,
    category: 'design',
    popular: true,
    aiPowered: true,
  },
  {
    id: 'text-editor',
    name: 'Smart Text Editor',
    description: 'AI-powered text editing and formatting',
    icon: FileText,
    category: 'text',
    popular: false,
    aiPowered: true,
  },
  {
    id: 'pdf-converter',
    name: 'PDF Converter',
    description: 'Convert documents to and from PDF',
    icon: Download,
    category: 'document',
    popular: true,
    aiPowered: false,
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Generate secure passwords with custom rules',
    icon: Lock,
    category: 'security',
    popular: false,
    aiPowered: false,
  },
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    description: 'Convert between different units of measurement',
    icon: Calculator,
    category: 'calculator',
    popular: false,
    aiPowered: false,
  },
  {
    id: 'base64-encoder',
    name: 'Base64 Encoder/Decoder',
    description: 'Encode and decode Base64 strings',
    icon: Upload,
    category: 'developer',
    popular: false,
    aiPowered: false,
  },
  {
    id: 'gradient-generator',
    name: 'Gradient Generator',
    description: 'Create beautiful CSS gradients',
    icon: Palette,
    category: 'design',
    popular: false,
    aiPowered: true,
  },
  {
    id: 'markdown-editor',
    name: 'Markdown Editor',
    description: 'Write and preview Markdown in real-time',
    icon: FileText,
    category: 'text',
    popular: false,
    aiPowered: false,
  },
  {
    id: 'qr-generator',
    name: 'QR Code Generator',
    description: 'Generate customizable QR codes',
    icon: Zap,
    category: 'utility',
    popular: true,
    aiPowered: false,
  },
]

const categories = [
  { id: 'all', name: 'All Tools', icon: Zap },
  { id: 'developer', name: 'Developer', icon: Code },
  { id: 'media', name: 'Media', icon: Image },
  { id: 'design', name: 'Design', icon: Palette },
  { id: 'text', name: 'Text', icon: FileText },
  { id: 'document', name: 'Documents', icon: Download },
  { id: 'security', name: 'Security', icon: Lock },
  { id: 'calculator', name: 'Calculators', icon: Calculator },
]

interface ToolsGridProps {
  searchQuery: string
  selectedCategory: string
  setSelectedCategory: (category: string) => void
}

export default function ToolsGrid({
  searchQuery,
  selectedCategory,
  setSelectedCategory,
}: ToolsGridProps) {
  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory =
        selectedCategory === 'all' || tool.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  const popularTools = tools.filter((tool) => tool.popular)

  return (
    <section id="tools" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-sm font-medium mb-4">
            <Star className="h-4 w-4" />
            <span>100+ Premium Tools</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Explore Our Tools
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover powerful utilities designed to boost your productivity
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{category.name}</span>
              </button>
            )
          })}
        </div>

        {/* Popular Tools Section */}
        {searchQuery === '' && selectedCategory === 'all' && (
          <div className="mb-16">
            <div className="flex items-center space-x-2 mb-6">
              <Star className="h-6 w-6 text-amber-500" />
              <h3 className="text-2xl font-bold text-slate-900">Most Popular</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
            <div className="mt-12 border-t border-slate-200 pt-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">All Tools</h3>
            </div>
          </div>
        )}

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools
            .filter((tool) => !tool.popular || searchQuery !== '' || selectedCategory !== 'all')
            .map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No tools found</h3>
            <p className="text-slate-600">
              Try adjusting your search or filter to find what you need
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200 hover:border-primary-300 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
      {/* AI Badge */}
      {tool.aiPowered && (
        <div className="absolute top-4 right-4 flex items-center space-x-1 px-2 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-semibold rounded-full">
          <Sparkles className="h-3 w-3" />
          <span>AI</span>
        </div>
      )}

      {/* Icon */}
      <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-secondary-100 group-hover:from-primary-200 group-hover:to-secondary-200 transition-colors">
        <Icon className="h-7 w-7 text-primary-600" />
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
        {tool.name}
      </h3>
      <p className="text-sm text-slate-600 mb-4 leading-relaxed">{tool.description}</p>

      {/* Action */}
      <div className="flex items-center text-primary-600 font-semibold text-sm group-hover:gap-2 transition-all">
        <span>Use Tool</span>
        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </div>

      {/* Hover Glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500/0 to-secondary-500/0 group-hover:from-primary-500/5 group-hover:to-secondary-500/5 transition-all pointer-events-none"></div>
    </div>
  )
}
