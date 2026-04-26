'use client'
import { useState } from 'react'

// Course segmentation = like a clothing store with separate sections:
// Men | Women | Kids. You pick your aisle and browse relevant items.
export default function CourseSegmentation() {
  const [activeTab, setActiveTab] = useState('Level-Specific')

  const tabs = ['Level-Specific', 'Topic-Specific', 'Industry-Specific', 'Program-Specific']

  const content = {
    'Level-Specific': [
      { title: 'Non-Tech Professionals',    desc: 'Business acumen and digital literacy for non-technical roles.',         icon: '📋' },
      { title: 'Tech Professionals',        desc: 'Advanced engineering, architecture, and systems thinking.',               icon: '💻' },
      { title: 'Senior Professionals',      desc: 'Executive leadership, strategy, and organizational transformation.',      icon: '🎯' },
      { title: 'Emerging Professionals',    desc: 'Foundational skills for fresh graduates and early-career hires.',         icon: '🌱' },
    ],
    'Topic-Specific': [
      { title: 'AI & Machine Learning',     desc: 'Hands-on ML pipelines, model deployment, and MLOps.',                    icon: '🤖' },
      { title: 'Data Science',              desc: 'Python, R, statistics, and business intelligence dashboards.',            icon: '📊' },
      { title: 'Cloud Computing',           desc: 'AWS, Azure, GCP certifications and architecture design.',                 icon: '☁️' },
      { title: 'Cybersecurity',             desc: 'Threat modelling, ethical hacking, and security governance.',             icon: '🔐' },
    ],
    'Industry-Specific': [
      { title: 'Banking & Finance',         desc: 'Fintech, risk management, and regulatory compliance.',                    icon: '🏦' },
      { title: 'Healthcare & Pharma',       desc: 'Digital health, clinical data, and regulatory affairs.',                  icon: '🏥' },
      { title: 'Manufacturing & Ops',       desc: 'Industry 4.0, lean manufacturing, and supply chain optimization.',       icon: '🏭' },
      { title: 'Retail & E-Commerce',       desc: 'Customer analytics, demand forecasting, and omnichannel strategy.',      icon: '🛍️' },
    ],
    'Program-Specific': [
      { title: 'Leadership Accelerator',    desc: '6-month immersive program for high-potential managers.',                 icon: '🚀' },
      { title: 'Digital Transformation',   desc: 'End-to-end change management and digital strategy program.',             icon: '🔄' },
      { title: 'Data Literacy Bootcamp',   desc: 'Intensive 4-week bootcamp for non-technical teams.',                     icon: '📚' },
      { title: 'Innovation Sprint',         desc: 'Design thinking and rapid prototyping workshop series.',                  icon: '💡' },
    ],
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Tailored <span className="gradient-text">Course Segmentation</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Strategic Skill Enhancement — find the perfect program for every learner profile.
          </p>
        </div>

        {/* Tab bar — like tabs on a file folder */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                  : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content cards — change when tab changes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {content[activeTab].map(item => (
            <div
              key={item.title}
              className="card-hover bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <span className="text-3xl mb-4 block">{item.icon}</span>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
