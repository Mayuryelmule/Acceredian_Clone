'use client'
// The Accredian Edge = "Why choose us over competitors?"
// Like a restaurant listing: Fresh ingredients | Expert chefs | Affordable prices
export default function AccredianEdge() {
  const edges = [
    {
      number: '1',
      title: 'Innovation-Focused Programs',
      desc: 'Courses designed around emerging tech trends like AI, ML, and Data Science — keeping your team ahead of industry shifts.',
      icon: '💡',
    },
    {
      number: '2',
      title: 'Advanced Technology',
      desc: 'Leveraging cutting-edge LMS platforms, simulations, and AI-powered assessments for a superior learning experience.',
      icon: '🚀',
    },
    {
      number: '3',
      title: 'Tailored Solutions',
      desc: 'Custom curriculum built for your organization\'s unique needs — not generic off-the-shelf content.',
      icon: '🎯',
    },
    {
      number: '4',
      title: 'Expert Facilitation',
      desc: 'Industry practitioners with 10+ years of experience lead every session, bridging theory and real-world application.',
      icon: '👨‍🏫',
    },
    {
      number: '5',
      title: 'Digital Enterprise',
      desc: 'End-to-end digital transformation support — from skills assessment to post-training performance tracking.',
      icon: '📊',
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            The <span className="gradient-text">Accredian Edge</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Five aspects of our strategy that make us the preferred choice for enterprise learning.
          </p>
        </div>

        {/* Vertical timeline layout — like steps on a staircase */}
        <div className="relative">
          {/* Vertical line connecting circles — like a spine of a ladder */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 -translate-x-1/2" />

          <div className="space-y-10">
            {edges.map((edge, index) => (
              <div
                key={edge.number}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Circle node — like a milestone marker on a roadmap */}
                <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg md:mx-auto">
                  {edge.number}
                </div>

                {/* Card — alternates left and right like a zigzag */}
                <div className={`card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex-1 max-w-sm ${
                  index % 2 === 0 ? 'md:mr-auto md:ml-8' : 'md:ml-auto md:mr-8'
                }`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{edge.icon}</span>
                    <h3 className="font-bold text-gray-900">{edge.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{edge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
