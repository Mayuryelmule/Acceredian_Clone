'use client'
// Domain Expertise = the "menu" of a restaurant — shows what subjects you cover.
// Each category is like a different cuisine type offered.
export default function DomainExpertise() {
  const domains = [
    { icon: '🤝', title: 'Leadership & Management',  count: '12 Programs' },
    { icon: '📈', title: 'Business & Strategy',       count: '8 Programs'  },
    { icon: '🔧', title: 'Operations & Excellence',   count: '10 Programs' },
    { icon: '💰', title: 'Finance Innovation',         count: '6 Programs'  },
    { icon: '💻', title: 'Tech & Data Analytics',     count: '15 Programs' },
    { icon: '🌿', title: 'Product & Innovation Hub',  count: '9 Programs'  },
  ]

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Our <span className="gradient-text">Domain Expertise</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Comprehensive learning solutions across all critical business functions.
          </p>
        </div>

        {/* 2x3 or 3x2 responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map(domain => (
            <div
              key={domain.title}
              className="card-hover group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 cursor-pointer"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform">
                {domain.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{domain.title}</h3>
              <p className="text-sm text-blue-600 font-medium">{domain.count}</p>
              <div className="mt-4 flex items-center text-xs text-gray-500 font-medium group-hover:text-blue-600 transition-colors">
                Explore Programs →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
