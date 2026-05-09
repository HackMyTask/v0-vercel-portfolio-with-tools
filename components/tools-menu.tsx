'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ToolCategory {
  id: string
  name: string
  description: string
  icon: string
  color: string
  tools: {
    id: string
    name: string
    description: string
  }[]
}

const toolCategories: ToolCategory[] = [
  {
    id: 'trading',
    name: 'AI Trading Tools',
    description: 'Automated trading and market analysis tools powered by AI',
    icon: '📈',
    color: 'from-blue-500/20 to-blue-600/20',
    tools: [
      { id: 'trading-bot', name: 'Trading Bot', description: 'Automated trading bot with AI analysis' },
      { id: 'market-analyzer', name: 'Market Analyzer', description: 'Real-time market data analysis' },
      { id: 'signal-detector', name: 'Signal Detector', description: 'Trading signal detection system' },
    ],
  },
  {
    id: 'content',
    name: 'Content Generation',
    description: 'AI-powered tools for content creation and optimization',
    icon: '✍️',
    color: 'from-purple-500/20 to-purple-600/20',
    tools: [
      { id: 'copy-writer', name: 'Copy Writer', description: 'Generate marketing copy automatically' },
      { id: 'seo-optimizer', name: 'SEO Optimizer', description: 'Optimize content for search engines' },
      { id: 'headline-generator', name: 'Headline Generator', description: 'Create engaging headlines' },
    ],
  },
  {
    id: 'productivity',
    name: 'Productivity Boost',
    description: 'Tools to enhance productivity and workflow automation',
    icon: '⚡',
    color: 'from-orange-500/20 to-orange-600/20',
    tools: [
      { id: 'task-automator', name: 'Task Automator', description: 'Automate repetitive tasks' },
      { id: 'note-organizer', name: 'Note Organizer', description: 'Smart note organization system' },
      { id: 'time-tracker', name: 'Time Tracker', description: 'AI-powered time tracking' },
    ],
  },
  {
    id: 'analytics',
    name: 'Data Analytics',
    description: 'Advanced analytics and data visualization tools',
    icon: '📊',
    color: 'from-green-500/20 to-green-600/20',
    tools: [
      { id: 'dashboard', name: 'Analytics Dashboard', description: 'Real-time analytics dashboard' },
      { id: 'report-gen', name: 'Report Generator', description: 'Auto-generate detailed reports' },
      { id: 'predictor', name: 'Data Predictor', description: 'Predictive analytics engine' },
    ],
  },
]

export default function ToolsMenu() {
  return (
    <section id="tools" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
          Explore My Tools
        </h2>
        <p className="text-lg text-foreground/60 max-w-2xl">
          A curated collection of AI-powered tools and experiments organized by category. Click any category to explore available tools.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {toolCategories.map((category) => (
          <Link
            key={category.id}
            href={`/tools/${category.id}`}
            className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            
            <div className="relative p-8 flex flex-col h-full">
              <div className="mb-4">
                <span className="text-4xl">{category.icon}</span>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              
              <p className="text-foreground/60 text-sm mb-6 flex-grow">
                {category.description}
              </p>

              <div className="space-y-2 mb-6">
                {category.tools.slice(0, 2).map((tool) => (
                  <div key={tool.id} className="text-xs text-foreground/50 flex items-start gap-2">
                    <span className="text-primary mt-1">→</span>
                    <span>{tool.name}</span>
                  </div>
                ))}
                {category.tools.length > 2 && (
                  <div className="text-xs text-primary/70 flex items-start gap-2 pt-1">
                    <span>+</span>
                    <span>{category.tools.length - 2} more tools</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                Explore Category
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8 text-center">
        <p className="text-foreground/70 mb-4">
          💡 More tools coming soon! Each tool is carefully crafted and tested for quality and performance.
        </p>
      </div>
    </section>
  )
}
