import Header from '@/components/header'
import AboutSection from '@/components/about-section'
import ToolsMenu from '@/components/tools-menu'
import ContactSection from '@/components/contact-section'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-32">
          <div className="space-y-6 text-center">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
                ✨ AI Tools Portfolio
              </span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl font-bold text-foreground leading-tight text-balance">
              Building AI Tools
              <span className="text-primary"> with Vibe Code</span>
            </h1>
            
            <p className="text-xl text-foreground/60 max-w-3xl mx-auto leading-relaxed text-balance">
              Explore a collection of AI-powered tools and experiments. From trading automation to content generation, each project represents innovative solutions built through continuous experimentation.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 pt-6">
              <a
                href="#tools"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg"
              >
                Explore Tools
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border border-primary/30 text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </section>

        <AboutSection />
        <ToolsMenu />
        <ContactSection />
      </main>
    </div>
  )
}
