'use client'

import { CheckCircle2, Briefcase } from 'lucide-react'

export function Experience() {
  const experiences = [
    {
      role: 'Digital Media Intern',
      company: 'ATcrews Technologies Pvt. Ltd.',
      duration: 'Mar 2025 – May 2025',
      impact: [
        'Increased social media engagement by 25%',
        'Created marketing creatives using Canva',
        'Contributed to product marketing strategy',
      ],
    },
    {
      role: 'Marketing Intern',
      company: 'VivaHIT India',
      duration: 'Feb 2024 – May 2024',
      impact: [
        'Scaled Instagram from 20K to 50K+ followers',
        'Conducted competitor & market research',
        'Designed promotional materials',
      ],
    },
    {
      role: 'HR & Project Manager',
      company: 'Rungta Tech (Student Startup)',
      duration: 'May 2024 – Dec 2024',
      impact: [
        'Designed wireframes for Hostel Management System',
        'Managed communications & documentation',
        'Tracked project milestones',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-6 bg-[#EDDCC6]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            A journey of growth, learning, and building impact across different domains
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent/20 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 w-16 h-16 rounded-full bg-white border-4 border-accent shadow-lg hidden md:flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-accent" />
                </div>

                {/* Content card */}
                <div className="md:ml-24 bg-white rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all border border-border">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>
                      <p className="text-lg text-muted-foreground font-medium">{exp.company}</p>
                    </div>
                    <span className="inline-block mt-2 md:mt-0 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold">
                      {exp.duration}
                    </span>
                  </div>

                  <div className="space-y-2 mt-6">
                    {exp.impact.map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
