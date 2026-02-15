'use client'

import { Trophy, Code2, BookOpen } from 'lucide-react'

export function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: 'Hackathons',
      items: ['Finalist – Smart India Hackathon 2024', 'Finalist – 7+ Hackathons'],
    },
    {
      icon: Code2,
      title: 'Open Source & Competitions',
      items: [
        'Runner-up – Next Gen Startup Pitching Competition',
        'Hacktoberfest 2025 – PR merged under top 10,000',
      ],
    },
    {
      icon: BookOpen,
      title: 'Certifications',
      items: [
        'Blockchain Technology',
        'Intermediate MERN Stack Developer',
        'DSA with Java',
        'Data Analytics Job Simulation (Deloitte)',
      ],
    },
  ]

  return (
    <section className="py-20 px-6 bg-[#FEF8E8]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
          Achievements & Recognitions
        </h2>
        <p className="text-lg text-muted-foreground mb-16">
          Milestones that showcase dedication and continuous growth
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="p-8 bg-card rounded-2xl border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/10 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-6">{category.title}</h3>
                <ul className="space-y-4">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <p className="text-muted-foreground">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
