'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

interface ToolCategory {
  id: string
  name: string
  description: string
  tools: {
    id: string
    name: string
    description: string
    status: 'active' | 'coming-soon'
  }[]
}

const toolsData: Record<string, ToolCategory> = {
  trading: {
    id: 'trading',
    name: 'AI Trading Tools',
    description: 'Automated trading and market analysis tools powered by AI algorithms',
    tools: [
      {
        id: 'trading-bot',
        name: 'Trading Bot',
        description: 'Automated trading bot with AI analysis and risk management',
        status: 'active',
      },
      {
        id: 'market-analyzer',
        name: 'Market Analyzer',
        description: 'Real-time market data analysis with predictive insights',
        status: 'active',
      },
      {
        id: 'signal-detector',
        name: 'Signal Detector',
        description: 'AI-powered trading signal detection system',
        status: 'coming-soon',
      },
    ],
  },
  content: {
    id: 'content',
    name: 'Content Generation',
    description: 'AI-powered tools for creating and optimizing content',
    tools: [
      {
        id: 'copy-writer',
        name: 'Copy Writer',
        description: 'Generate compelling marketing copy automatically',
        status: 'active',
      },
      {
        id: 'seo-optimizer',
        name: 'SEO Optimizer',
        description: 'Optimize content for search engines intelligently',
        status: 'active',
      },
      {
        id: 'headline-generator',
        name: 'Headline Generator',
        description: 'Create engaging headlines for any content',
        status: 'coming-soon',
      },
    ],
  },
  productivity: {
    id: 'productivity',
    name: 'Productivity Boost',
    description: 'Tools designed to enhance productivity and automate workflows',
    tools: [
      {
        id: 'task-automator',
        name: 'Task Automator',
        description: 'Automate repetitive tasks with AI assistance',
        status: 'active',
      },
      {
        id: 'note-organizer',
        name: 'Note Organizer',
        description: 'Smart note organization with AI categorization',
        status: 'coming-soon',
      },
      {
        id: 'time-tracker',
        name: 'Time Tracker',
        description: 'AI-powered time tracking and productivity insights',
        status: 'coming-soon',
      },
    ],
  },
  analytics: {
    id: 'analytics',
    name: 'Data Analytics',
    description: 'Advanced analytics and visualization tools for data-driven decisions',
    tools: [
      {
        id: 'dashboard',
        name: 'Analytics Dashboard',
        description: 'Real-time analytics dashboard with custom metrics',
        status: 'active',
      },
      {
        id: 'report-gen',
        name: 'Report Generator',
        description: 'Auto-generate detailed reports with AI insights',
        status: 'active',
      },
      {
        id: 'predictor',
        name: 'Data Predictor',
        description: 'Predictive analytics engine with machine learning',
        status: 'coming-soon',
      },
    ],
  },
}

export default function ToolsCategoryPage({ params }: { params: { category: string } }) {
  const category = toolsData[params.category]

  if (!category) {
    return (
      <div className="min-h-screen bg-background py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Category Not Found</h1>
          <p className="text-foreground/60 mb-8">The category you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Category Header */}
        <div className="mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4 text-balance">
            {category.name}
          </h1>
          <p className="text-xl text-foreground/60 max-w-3xl">
            {category.description}
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {category.tools.map((tool) => (
            <div
              key={tool.id}
              className="group relative rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-300 overflow-hidden hover:shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative p-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {tool.name}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      tool.status === 'active'
                        ? 'bg-green-500/20 text-green-700 dark:text-green-400'
                        : 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400'
                    }`}
                  >
                    {tool.status === 'active' ? '● Active' : '◐ Coming Soon'}
                  </span>
                </div>

                <p className="text-foreground/60 mb-6 leading-relaxed">
                  {tool.description}
                </p>

                {tool.status === 'active' ? (
                  <Link
                    href={`/tools/${params.category}/${tool.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
                  >
                    Try Tool
                    <span>→</span>
                  </Link>
                ) : (
                  <button
                    disabled
                    className="inline-flex items-center gap-2 px-4 py-2 bg-muted text-muted-foreground rounded-lg font-semibold cursor-not-allowed opacity-60"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Ready to explore more?
          </h2>
          <p className="text-foreground/60 mb-6 max-w-2xl mx-auto">
            Discover other tool categories and AI experiments that might interest you.
          </p>
          <Link
            href="/#tools"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
          >
            View All Categories
          </Link>
        </div>
      </main>
    </div>
  )
}
