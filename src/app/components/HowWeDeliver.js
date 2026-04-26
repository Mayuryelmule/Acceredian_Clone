'use client'
// "How We Deliver Results" = the delivery process.
// Like a pizza app showing: Order → Prepare → Dispatch → Deliver.
export default function HowWeDeliver() {
  const steps = [
    {
      step: '01',
      title: 'Skill Gap Analysis',
      desc: 'We audit your team\'s current skill levels vs. required competencies through structured assessments.',
      icon: '🔍',
    },
    {
      step: '02',
      title: 'Custom Training Design',
      desc: 'Our curriculum experts design a bespoke learning journey tailored to your business goals.',
      icon: '✏️',
    },
    {
      step: '03',
      title: 'Flexible Program Delivery',
      desc: 'Instructor-led sessions, self-paced modules, or blended learning — delivered on your schedule.',
      icon: '🖥️',
    },
    {
      step: '04',
      title: 'Outcome Measurement',
      desc: 'Post-training assessments and ROI dashboards show real, measurable skill improvement.',
      icon: '📊',
    },
  ]

  const results = [
    { metric: '3.2x', label: 'Faster Skill Adoption' },
    { metric: '89%',  label: 'Course Completion Rate' },
    { metric: '42%',  label: 'Productivity Increase' },
    { metric: '60+',  label: 'Industry Certifications' },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            How We Deliver Results That Matter?
          </h2>
          <p className="text-blue-200 max-w-xl mx-auto">
            A structured, data-driven process that ensures training translates to on-the-job performance.
          </p>
        </div>

        {/* 4-step process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, i) => (
            <div key={step.step} className="relative">
              {/* Connector arrow between steps (not on last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2 text-blue-300 text-2xl z-10">→</div>
              )}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 h-full">
                <div className="text-4xl font-extrabold text-blue-300 mb-3">{step.step}</div>
                <div className="text-2xl mb-3">{step.icon}</div>
                <h3 className="font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-blue-200 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Result metrics — like a scoreboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {results.map(r => (
            <div key={r.label} className="text-center bg-white/10 rounded-2xl p-6 border border-white/20">
              <div className="text-4xl font-extrabold text-white mb-1">{r.metric}</div>
              <div className="text-blue-200 text-sm">{r.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
