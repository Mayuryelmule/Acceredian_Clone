'use client'
import { useState } from 'react'

// FAQ = Frequently Asked Questions — like a "Common Doubts" section
// in an instruction manual. Opens/closes like an accordion (folded paper).
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      q: 'Does Accredian provide customized enterprise training programs?',
      a: 'Yes! Every program is tailored to your organization\'s specific needs, industry vertical, and learning objectives. We begin with a skill gap analysis before designing any curriculum.',
    },
    {
      q: 'What delivery formats are available?',
      a: 'We offer instructor-led training (ILT), virtual instructor-led training (VILT), self-paced e-learning modules, and blended formats — all accessible on our LMS platform.',
    },
    {
      q: 'How does Accredian measure training effectiveness?',
      a: 'Using the Kirkpatrick Model, we measure learning at 4 levels: Reaction, Learning, Behaviour, and Business Results. Detailed analytics dashboards are provided to HR and L&D leaders.',
    },
    {
      q: 'What industries does Accredian serve?',
      a: 'We work across BFSI, Healthcare, IT/Tech, Manufacturing, Retail, and more. Our domain experts have deep industry experience to make training contextually relevant.',
    },
    {
      q: 'Is there a minimum team size for enterprise training?',
      a: 'We typically work with teams of 20 or more, but we can discuss options for smaller cohorts. Reach out to our enterprise team for a custom proposal.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-500">Everything you need to know about Accredian Enterprise.</p>
        </div>

        {/* Accordion list — like expandable drawer sections */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-semibold text-gray-900 text-sm md:text-base">{faq.q}</span>
                {/* +/- indicator — like a zipper opening/closing */}
                <span className={`ml-4 flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm transition-transform ${
                  openIndex === i ? 'rotate-45' : ''
                }`}>
                  +
                </span>
              </button>

              {/* Answer panel — slides open when active */}
              {openIndex === i && (
                <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
