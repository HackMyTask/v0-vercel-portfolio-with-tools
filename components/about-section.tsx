'use client'

export default function AboutSection() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
              Hi, I&apos;m experimenting
            </h2>
            <p className="text-lg text-primary font-semibold">
              Building AI tools with Vibe Code
            </p>
          </div>
          
          <p className="text-foreground/70 leading-relaxed text-lg">
            I&apos;m passionate about exploring the intersection of AI, design, and code. Through experimentation with Vibe Code, I&apos;m creating a collection of AI-powered tools and applications that push the boundaries of what&apos;s possible in web development.
          </p>
          
          <p className="text-foreground/70 leading-relaxed text-lg">
            Each tool in this portfolio represents a different experiment, exploring various AI capabilities, from trading automation to creative applications. My goal is to showcase innovative solutions and share my learning journey.
          </p>
          
          <div className="flex flex-wrap gap-3 pt-4">
            {['AI', 'Web Dev', 'Experimentation', 'Trading', 'Automation'].map((tag) => (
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
                <p className="text-3xl font-bold text-primary">10+</p>
                <p className="text-foreground/60 text-sm mt-2">AI Experiments</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-lg border border-border/50 text-center">
                <p className="text-2xl font-bold text-accent">2026</p>
                <p className="text-foreground/60 text-xs mt-1">Year Started</p>
              </div>
              <div className="bg-card p-4 rounded-lg border border-border/50 text-center">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-foreground/60 text-xs mt-1">Experimental</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
