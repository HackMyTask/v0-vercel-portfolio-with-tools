import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg sm:text-xl text-foreground hover:text-primary transition-colors">
          Portfolio
        </Link>
        <div className="flex items-center gap-6">
          <Link href="#about" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="#tools" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            Tools
          </Link>
          <Link href="#contact" className="text-sm px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  )
}
