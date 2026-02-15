'use client'

export function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'Java', 'Solidity'],
      span: 'md:col-span-1',
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['React.js', 'Node.js', 'MERN Stack', 'Ether.js'],
      span: 'md:col-span-1',
    },
    {
      title: 'Tools & Platforms',
      skills: ['MetaMask', 'Thirdweb SDK', 'Remix IDE', 'Git', 'VS Code', 'Figma', 'Canva', 'Power BI'],
      span: 'md:col-span-1',
    },
    {
      title: 'Soft Skills',
      skills: ['Leadership', 'Strategic Planning', 'Project Management', 'Public Speaking', 'Team Management'],
      span: 'md:col-span-1',
    },
  ]

  return (
    <section id="skills" className="py-20 px-6 bg-[#EDDCC6]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
          Skills & Expertise
        </h2>
        <p className="text-lg text-muted-foreground mb-16">
          A comprehensive toolkit built through hands-on experience and continuous learning
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`${category.span} p-8 bg-white/60 backdrop-blur-sm border border-white/50 rounded-2xl hover:shadow-lg hover:border-pink-300 transition-all`}
            >
              <h3 className="text-xl font-bold text-foreground mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-pink-100/80 text-pink-700 text-sm font-medium rounded-full hover:bg-pink-200 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
