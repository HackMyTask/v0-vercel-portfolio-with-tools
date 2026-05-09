'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function ToolPage({ 
  params 
}: { 
  params: { category: string; toolId: string } 
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href={`/tools/${params.category}`}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {params.category.charAt(0).toUpperCase() + params.category.slice(1)}
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Tool Header */}
        <div className="mb-16">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
            {params.category.toUpperCase()}
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4 text-balance">
            {params.toolId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </h1>
          <p className="text-xl text-foreground/60 max-w-3xl">
            An AI-powered tool designed to streamline your workflow and boost productivity with intelligent automation.
          </p>
        </div>

        {/* Tool Interface Placeholder */}
        <div className="bg-card border border-border/50 rounded-xl p-8 sm:p-12 mb-16">
          <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center border border-border/50">
            <div className="text-center">
              <div className="text-5xl mb-4">⚙️</div>
              <p className="text-foreground/60 mb-2">Tool interface coming soon</p>
              <p className="text-sm text-foreground/40">This tool is currently in development</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'AI-Powered',
                description: 'Advanced artificial intelligence for smart automation',
              },
              {
                title: 'Real-Time Updates',
                description: 'Live data processing and instant feedback',
              },
              {
                title: 'User-Friendly',
                description: 'Intuitive interface designed for easy use',
              },
              {
                title: 'Customizable',
                description: 'Configure settings to match your needs',
              },
              {
                title: 'High Performance',
                description: 'Optimized for speed and reliability',
              },
              {
                title: 'Secure & Private',
                description: 'Your data is protected with encryption',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg border border-border/50 bg-card hover:border-primary/50 transition-colors"
              >
                <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-foreground/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Interested in this tool?
          </h2>
          <p className="text-foreground/60 mb-6 max-w-2xl mx-auto">
            Get notified when this tool is ready for use, or explore other available tools in our portfolio.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all">
              Notify Me
            </button>
            <Link
              href="/"
              className="px-6 py-3 border border-primary/30 text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
