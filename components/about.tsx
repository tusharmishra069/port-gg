'use client'

export function About() {
  const highlights = [
    'Founder & Lead – Karmika (All-Girls Tech Community)',
    'Google Student Ambassador',
    'Finalist – Smart India Hackathon 2024',
    'Awarded by Honourable Governor of Chhattisgarh',
  ]

  return (
    <section id="about" className="py-20 px-6 bg-[#FEF8E8]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Collage - Left Side */}
          <div className="relative h-[400px] md:h-[500px]">
            {/* Large image on the left */}
            <div className="absolute left-0 top-0 w-[55%] h-[65%] md:h-[70%] overflow-hidden rounded-2xl shadow-lg">
              <img
                src="/about1.jpeg"
                alt="Kriti speaking at event"
                className="w-full h-full object-cover"
                loading="lazy"
                width={600}
                height={800}
              />
            </div>

            {/* Smaller image on top right */}
            <div className="absolute right-0 top-[8%] md:top-[10%] w-[50%] h-[40%] md:h-[45%] overflow-hidden rounded-2xl shadow-lg border-4 border-white">
              <img
                src="/about2.jpeg"
                alt="Kriti at Google event"
                className="w-full h-full object-cover"
                loading="lazy"
                width={600}
                height={600}
              />
            </div>
          </div>

          {/* Content - Right Side */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I am a Computer Science undergraduate passionate about community building, full-stack
              development, and digital strategy. I blend technical skills with leadership and
              marketing experience to create high-impact digital ecosystems.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              My mission is to reduce opportunity gaps in technology for women and create spaces
              where ambitious women can learn, build, and grow together.
            </p>

            {/* Highlights */}
            <div className="space-y-3">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-foreground font-medium">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
