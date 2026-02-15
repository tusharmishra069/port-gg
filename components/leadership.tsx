'use client'

import { Award, Users, TrendingUp } from 'lucide-react'

export function Leadership() {
  const positions = [
    {
      role: 'Founder & Lead',
      organization: 'Karmika – All Girls Community',
      duration: 'June 2025 – Present',
      focus: 'Reducing opportunity gaps in technology for women.',
      icon: Users,
      color: 'from-pink-500 to-rose-500',
    },
    {
      role: 'Google Student Ambassador',
      organization: 'Google India',
      duration: 'Sep 2025 – Dec 2025',
      impact: 'Organized workshops & hackathons for 2000+ participants.',
      icon: Award,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      role: 'GDG On-Campus Organizer',
      organization: 'GDG RCET',
      duration: 'Sep 2024 – Jul 2025',
      impact: 'Boosted community membership by 40%.',
      icon: TrendingUp,
      color: 'from-purple-500 to-indigo-500',
    },
  ]

  return (
    <section className="py-20 px-6 bg-[#EDDCC6]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Leadership & Initiatives
          </h2>
          <p className="text-lg text-muted-foreground">
            Leading communities and driving positive change in tech
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {positions.map((position, index) => {
            const Icon = position.icon
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all border border-border overflow-hidden"
              >
                {/* Gradient accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${position.color}`} />

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-accent" />
                </div>

                {/* Content */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold mb-3">
                    {position.duration}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mb-2">{position.role}</h3>
                  <p className="text-muted-foreground font-medium text-sm">{position.organization}</p>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {position.focus || position.impact}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
