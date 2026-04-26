'use client'
import { useState } from 'react'

// Contact section = the "checkout counter" of the website.
// Where interested visitors take the final step to become leads.
export default function Contact() {
  const [form, setForm]         = useState({ name: '', email: '', company: '', message: '' })
  const [status, setStatus]     = useState('idle') // idle | loading | success | error

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'contact-form' }),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: copy */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Want to Learn More About Our Training Solutions?
            </h2>
            <p className="text-blue-200 mb-8 leading-relaxed">
              Speak with our enterprise learning consultants to discover how
              Accredian can transform your workforce performance.
            </p>

            <div className="space-y-4">
              {[
                { icon: '📞', text: '+91 98765 43210' },
                { icon: '📧', text: 'enterprise@accredian.com' },
                { icon: '📍', text: 'Bengaluru | Mumbai | Delhi | Hyderabad' },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-3 text-blue-100">
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-white rounded-2xl p-8 text-gray-900">
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-500 text-sm">Our team will reach out within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Get a Free Consultation</h3>

                {/* Input fields — like filling in a form at a bank */}
                {[
                  { name: 'name',    placeholder: 'Your Full Name',    type: 'text'  },
                  { name: 'email',   placeholder: 'Work Email Address', type: 'email' },
                  { name: 'company', placeholder: 'Company Name',       type: 'text'  },
                ].map(field => (
                  <input
                    key={field.name}
                    type={field.type}
                    name={field.name}
                    required
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                ))}

                <textarea
                  name="message"
                  rows={3}
                  placeholder="What are your training needs? (optional)"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                />

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-colors disabled:opacity-60"
                >
                  {status === 'loading' ? 'Sending...' : 'Request Free Demo →'}
                </button>

                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
