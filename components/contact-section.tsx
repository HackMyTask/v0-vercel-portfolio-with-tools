'use client'
import { Mail, Facebook, Instagram, Twitter } from 'lucide-react'

// Custom Threads SVG icon (tidak ada di lucide-react)
function ThreadsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 192 192"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M141.537 88.988a66.667 66.667 0 0 0-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1h-.34c-14.986 0-27.449 6.396-35.12 18.036l13.779 9.452c5.73-8.695 14.724-10.548 21.348-10.548h.229c8.249.053 14.474 2.452 18.503 7.129 2.932 3.405 4.893 8.111 5.864 14.05-7.314-1.243-15.224-1.626-23.68-1.14-23.82 1.371-39.134 15.264-38.105 34.568.522 9.792 5.4 18.216 13.735 23.719 6.982 4.676 15.987 6.95 25.345 6.445 12.34-.679 22.024-5.395 28.774-14.013 5.153-6.622 8.408-15.19 9.879-26.007 5.93 3.578 10.321 8.34 12.8 14.157 4.482 10.674 4.753 28.222-9.275 42.26-12.332 12.34-27.178 17.696-49.549 17.856-24.768-.179-43.489-8.131-55.678-23.638C48.646 133.022 42.737 112.94 42.498 88c.239-24.94 6.148-45.022 17.57-59.709C72.257 13.784 91 5.832 115.768 5.652c24.917.18 43.864 8.17 56.348 23.75 6.128 7.688 10.73 17.395 13.743 28.853l16.158-4.312c-3.586-13.98-9.428-25.99-17.472-35.821C168.979 1.441 145.038-8.342 115.868 8.152l-.1.001C86.599 8.33 62.5 20.338 46.496 42.427 32.83 61.865 25.595 89.144 25.328 124c.267 34.855 7.502 62.134 21.168 81.573 16.004 22.089 40.103 34.097 69.372 34.275h.1c25.628-.172 47.818-7.549 64.279-24.002 20.8-20.803 20.174-47.065 13.309-63.126-5.031-11.977-14.714-21.674-28.019-28.002ZM96.677 148.42c-10.455.575-21.32-4.111-21.868-14.16-.412-7.737 5.493-16.373 23.312-17.402 2.04-.118 4.043-.174 6.012-.174 6.176 0 11.976.6 17.312 1.762-1.97 24.545-14.052 29.43-24.768 29.974Z" />
    </svg>
  )
}

export default function ContactSection() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-border/50">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
          Let's Connect
        </h2>
        <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
          Interested in my tools or want to collaborate? Get in touch!
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        {[
          {
            icon: Mail,
            label: 'Email',
            value: 'hackmytask777@gmail.com',
            href: 'mailto:hackmytask777@gmail.com',
          },
          {
            icon: Facebook,
            label: 'Facebook',
            value: '/hackmytask',
            href: 'https://web.facebook.com/profile.php?id=61589321258422',
          },
          {
            icon: Instagram,
            label: 'Instagram',
            value: '@hackmytask',
            href: 'https://www.instagram.com/hackmytask/',
          },
          {
            icon: Twitter,
            label: 'X (Twitter)',
            value: '@HackMytask',
            href: 'https://x.com/HackMytask',
          },
          {
            icon: ThreadsIcon,
            label: 'Threads',
            value: '@hackmytask',
            href: 'https://www.threads.com/@hackmytask',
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
