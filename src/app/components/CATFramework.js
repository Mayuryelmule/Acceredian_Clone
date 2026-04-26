'use client'
// CAT Framework = the "how we work" process.
// Like explaining a car service: Inspect → Fix → Test → Deliver.
// CAT = Concept → Application → Tools
export default function CATFramework() {
  const steps = [
    {
      letter: 'C',
      title: 'Concept',
      color: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      desc: 'Deep theoretical understanding of the subject — the "why" behind every skill.',
      icon: '📖',
    },
    {
      letter: 'A',
      title: 'Application',
      color: 'from-indigo-500 to-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      desc: 'Real-world case studies and hands-on exercises — the "how" put into practice.',
      icon: '🛠️',
    },
    {
      letter: 'T',
      title: 'Tools',
      color: 'from-violet-500 to-violet-600',
      bg: 'bg-violet-50',
      border: 'border-violet-200',
      desc: 'Industry-standard tools and technology mastery — the "what" you use on the job.',
      icon: '⚙️',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: explanation */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The <span className="gradient-text">CAT Framework</span>
            </h2>
            <p className="text-gray-500 mb-10 leading-relaxed">
              Our proprietary learning methodology that drives measurable outcomes.
              Every program is designed around three pillars that together create
              complete, job-ready skills.
            </p>

            <div className="space-y-5">
              {steps.map(step => (
                <div
                  key={step.letter}
                  className={`card-hover flex items-start gap-5 p-5 rounded-2xl ${step.bg} border ${step.border}`}
                >
                  {/* Letter badge */}
                  <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${step.color} text-white rounded-xl flex items-center justify-center font-extrabold text-xl shadow-md`}>
                    {step.letter}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span>{step.icon}</span>
                      <h3 className="font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual figure-8 / infinity icon representation */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72">
              {/* Outer ring — like a continuous learning loop */}
              <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-spin-slow opacity-40" />
              <div className="absolute inset-6 border-4 border-indigo-200 rounded-full animate-spin-slow opacity-30" style={{animationDirection: 'reverse'}} />

              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-6xl font-extrabold gradient-text">CAT</div>
                <div className="text-sm text-gray-500 mt-2 font-medium">Learning Framework</div>
                <div className="flex gap-2 mt-4">
                  {steps.map(s => (
                    <div key={s.letter} className={`w-8 h-8 bg-gradient-to-br ${s.color} text-white rounded-lg flex items-center justify-center text-xs font-bold`}>
                      {s.letter}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
