'use client'

export default function AboutSection() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
              Hi, I&apos;m  Alfan
            </h2>
            <p className="text-lg text-primary font-semibold">
              AI Solopreneur · Builder · Bali, Indonesia
            </p>
          </div>

          <p className="text-foreground/70 leading-relaxed text-lg">
            I build AI-powered tools, bots, and automation systems — from crypto trading bots and YouTube automation to music generation and affiliate marketing. I work across Python, Next.js, and no-code platforms to ship fast and experiment often.
          </p>

          <p className="text-foreground/70 leading-relaxed text-lg">
            This library is a curated collection of the AI tools I use and recommend — spanning music production, trading, content creation, coding, and more. Built for builders who move fast.
          </p>

          <div className="flex flex-wrap gap-3 pt-4">
            {['AI Automation', 'Crypto Trading', 'Music Production', 'Python Bots', 'Content Creation'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 sm:p-12 border border-border/50">
          <div className="space-y-4">
            <div className="h-40 bg-primary/5 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-foreground/60 text-sm mt-2">AI Tools Curated</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-lg border border-border/50 text-center">
                <p className="text-2xl font-bold text-accent">5+</p>
                <p className="text-foreground/60 text-xs mt-1">Income Streams</p>
              </div>
              <div className="bg-card p-4 rounded-lg border border-border/50 text-center">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-foreground/60 text-xs mt-1">AI-Powered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
