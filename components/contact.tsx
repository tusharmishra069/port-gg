'use client'

import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'kritipriya1206@gmail.com',
      href: 'mailto:kritipriya1206@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-6204276054',
      href: 'tel:+916204276054',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bhilai, Chhattisgarh, India',
      href: '#',
    },
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kriti-priya-9ba738279/',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/kritipriya12',
    },
    {
      icon: Twitter,
      label: 'Twitter',
      href: 'https://x.com/KritiPriya1206',
    },
  ]

  return (
    <section id="contact" className="py-20 px-6 bg-[#FEF8E8]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Let's Build Impact Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to collaborating on exciting projects and community initiatives. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <a
                key={index}
                href={info.href}
                className="p-8 bg-card rounded-2xl border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/10 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                  <Icon className="w-6 h-6 text-accent group-hover:text-accent-foreground" />
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{info.label}</p>
                <p className="text-foreground font-medium">{info.value}</p>
              </a>
            )
          })}
        </div>

        <div className="text-center space-y-6">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8"
          >
            Send Me an Email
          </Button>

          <div className="flex justify-center gap-6">
            {socialLinks.map((social, index) => {
              const Icon = social.icon
              return (
                <a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                  aria-label={social.label}
                >
                  <Icon className="w-5 h-5 text-accent hover:text-accent-foreground" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
