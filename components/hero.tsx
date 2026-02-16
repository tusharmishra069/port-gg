'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-6 py-12 relative overflow-hidden bg-gradient-to-b from-[#FEF8E8] via-[#FFE8F0] to-[#FFB6D9]">
      {/* Main Content */}
      <div className="relative flex flex-col items-center justify-center gap-6 md:gap-8 max-w-5xl w-full">
        {/* Text Content - Behind Image on Desktop, Above on Mobile */}
        <div className="relative md:absolute top-0 left-0 right-0 text-center z-0 md:pt-8">
          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-2 leading-tight">
            Hi I'm Kriti
          </h2>
          <p className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light italic text-foreground/80">
            Project Manager & Community Builder
          </p>
        </div>

        {/* Profile Image - In Front */}
        <div className="relative z-10 w-full max-w-2xl mt-4 md:mt-32 lg:mt-40">
          <img
            src="/hero.png"
            alt="Kriti Priya - Project Manager & Community Builder"
            className="w-full h-auto object-contain rounded-2xl"
            loading="eager"
            width={800}
            height={800}
          />

          {/* Desktop Layout - Absolute Positioning */}
          <div className="hidden md:block">
            {/* Availability Badge & CTA - Left Side (Desktop) */}
            <div className="absolute -left-4 lg:-left-72 top-1/2 -translate-y-1/2 flex flex-col gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-white/50">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-sm font-medium text-foreground whitespace-nowrap">Available for opportunities</span>
              </div>

              <a
                href="https://www.linkedin.com/in/kriti-priya-9ba738279/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-105 transition-all duration-300 rounded-full px-8 py-6 text-base font-medium whitespace-nowrap mt-[100px] border border-white/50 backdrop-blur-sm"
                >
                  Connect with me
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
            </div>

            {/* Description & Social Proof - Right Side (Desktop) */}
            <div className="absolute -right-4 lg:-right-72 top-1/2 -translate-y-1/2 w-64 lg:w-80 flex flex-col gap-4">
              <p className="text-sm lg:text-base text-foreground/80 leading-relaxed bg-white/70 backdrop-blur-sm border border-white/50 rounded-2xl p-4">
                Passionate about building tech communities, scalable platforms, and impactful digital experiences that connect users with value.
              </p>

              <div className="flex items-center gap-4 mt-[30px]">
                <div className="flex -space-x-3">
                  <img
                    src="/avatar1.png"
                    alt="Karmika community member"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/avatar2.png"
                    alt="Karmika community member"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/avatar3.png"
                    alt="Karmika community member"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                </div>
                <p className="text-sm text-foreground/70 pl-5">
                  <span className="font-semibold text-foreground">Trusted by 1200+</span> members in Karmika community
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Stacked Below Image */}
        <div className="md:hidden w-full flex flex-col items-center gap-6 mt-6">
          {/* Availability Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-white/50">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-foreground">Available for opportunities</span>
          </div>

          {/* Description */}
          <p className="text-sm text-foreground/80 leading-relaxed bg-white/70 backdrop-blur-sm border border-white/50 rounded-2xl p-4 text-center max-w-md">
            Passionate about building tech communities, scalable platforms, and impactful digital experiences that connect users with value.
          </p>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex -space-x-3">
              <img
                src="/avatar1.png"
                alt="Karmika community member"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <img
                src="/avatar2.png"
                alt="Karmika community member"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <img
                src="/avatar3.png"
                alt="Karmika community member"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
            </div>
            <p className="text-sm text-foreground/70 text-center sm:text-left">
              <span className="font-semibold text-foreground">Trusted by 1200+</span> members in Karmika community
            </p>
          </div>

          {/* CTA Button */}
          <a
            href="https://www.linkedin.com/in/kriti-priya-9ba738279/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-xs"
          >
            <Button
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-105 transition-all duration-300 rounded-full px-8 py-6 text-base font-medium border border-white/50 backdrop-blur-sm"
            >
              Connect with me
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
