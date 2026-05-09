'use client'

import { Mail, Github, Linkedin, Twitter } from 'lucide-react'

export default function ContactSection() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-border/50">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
          Let&apos;s Connect
        </h2>
        <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
          Interested in my tools or want to collaborate? Get in touch!
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {[
          {
            icon: Mail,
            label: 'Email',
            value: 'hello@portfolio.com',
            href: 'mailto:hello@portfolio.com',
          },
          {
            icon: Github,
            label: 'GitHub',
            value: '@yourprofile',
            href: 'https://github.com',
          },
          {
            icon: Linkedin,
            label: 'LinkedIn',
            value: '/in/yourprofile',
            href: 'https://linkedin.com',
          },
          {
            icon: Twitter,
            label: 'Twitter',
            value: '@yourhandle',
            href: 'https://twitter.com',
          },
        ].map((contact, idx) => {
          const Icon = contact.icon
          return (
            <a
              key={idx}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-xl border border-border/50 bg-card hover:bg-primary/5 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground/60">{contact.label}</p>
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {contact.value}
                </p>
              </div>
            </a>
          )
        })}
      </div>

      <div className="text-center pt-8 border-t border-border/50">
        <p className="text-sm text-foreground/50">
          © 2026 Portfolio. Built with Next.js & Vibe Code.
        </p>
      </div>
    </section>
  )
}
