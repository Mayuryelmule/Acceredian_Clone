'use client'
// Testimonials = "Word of mouth" section.
// Like reading product reviews before buying on Amazon.
export default function Testimonials() {
  const testimonials = [
    {
      name: 'Ritu Mehta',
      role: 'L&D Head, Bayer India',
      avatar: '👩‍💼',
      text: 'Accredian transformed how we approach upskilling. The Data Science bootcamp for our analytics team saw a 94% completion rate — unheard of in our previous programs.',
      stars: 5,
    },
    {
      name: 'Arvind Kumar',
      role: 'CHRO, HCL Technologies',
      avatar: '👨‍💼',
      text: 'The custom curriculum for our engineering managers was spot-on. Real case studies, great instructors, and the post-training assessment tools gave us clear ROI visibility.',
      stars: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Talent Director, ADP',
      avatar: '👩‍🎓',
      text: 'We rolled out the Leadership Accelerator to 200+ managers across 6 locations. The flexibility of VILT combined with project work made it truly impactful.',
      stars: 5,
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Testimonials from Our{' '}
            <span className="gradient-text">Partners</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            What our enterprise clients say about their training journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(t => (
            <div
              key={t.name}
              className="card-hover bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative"
            >
              {/* Quote mark — decorative, like a speech bubble */}
              <div className="text-6xl text-blue-100 font-serif absolute top-4 right-6 leading-none">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {'★'.repeat(t.stars).split('').map((s, i) => (
                  <span key={i} className="text-yellow-400">{s}</span>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-lg">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
