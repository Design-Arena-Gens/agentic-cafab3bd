'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ToolsGrid from '@/components/ToolsGrid'
import Features from '@/components/Features'
import AIAssistant from '@/components/AIAssistant'
import Footer from '@/components/Footer'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  return (
    <main className="min-h-screen">
      <Header />
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <ToolsGrid
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <Features />
      <AIAssistant />
      <Footer />
    </main>
  )
}
