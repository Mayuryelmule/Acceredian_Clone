'use client'
// Partners section = like "As Seen On" logos on a product page.
// It builds credibility — "big companies trust us, you can too."
export default function Partners() {
  const partners = [
    { name: 'Bayer',  emoji: '🔬' },
    { name: 'ADP',    emoji: '💼' },
    { name: 'ZF',     emoji: '⚙️' },
    { name: 'IBM',    emoji: '🖥️' },
    { name: 'HCL',    emoji: '🌐' },
    { name: 'Reliance', emoji: '🏢' },
  ]

  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Our Proven{' '}
            <span className="gradient-text">Partnerships</span>
          </h2>
          <p className="text-gray-500 text-sm">
            Trusted by Global Enterprises & MNCs for Workforce Transformation
          </p>
        </div>

        {/* Logo grid — like a "wall of fame" */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {partners.map(p => (
            <div
              key={p.name}
              className="card-hover flex flex-col items-center justify-center p-6 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer"
            >
              <span className="text-3xl mb-2">{p.emoji}</span>
              <span className="text-sm font-semibold text-gray-700">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
