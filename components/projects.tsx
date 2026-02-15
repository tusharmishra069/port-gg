'use client'

import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Projects() {
  const projects = [
    {
      title: 'Karmika Website',
      tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Vite'],
      description: 'Community platform centralizing events, resources & membership management.',
      impact: 'Improved information accessibility for community members.',
    },
    {
      title: 'Prompt with Gemini',
      tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Vite'],
      description: 'Centralized prompt repository platform.',
      impact: 'Achieved 2000+ engagements within one week.',
    },
  ]

  return (
    <section id="projects" className="py-20 px-6 bg-[#FEF8E8]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
          Featured Projects
        </h2>
        <p className="text-lg text-muted-foreground mb-16">
          Building solutions that create impact and drive meaningful change
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden p-8 bg-card rounded-2xl border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/10 transition-all"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <p className="text-sm font-medium text-accent mb-6">{project.impact}</p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="rounded-full group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all"
              >
                View Project
                <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
