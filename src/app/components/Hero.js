'use client'
import { useState } from 'react'

// Hero section = the "shop window" — first thing visitors see.
// It needs to grab attention and explain the value instantly.
export default function Hero() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Send to our API route (Next.js backend)
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source: 'hero' }),
    })
    if (res.ok) setSubmitted(true)
  }

  // Stats shown in hero — social proof like "4.8★ on Google Maps"
  const stats = [
    { value: '200+', label: 'Enterprise Clients' },
    { value: '50K+', label: 'Employees Trained' },
    { value: '100+', label: 'Expert Trainers' },
    { value: '95%', label: 'Satisfaction Rate' },
  ]

  return (
    <section id="home" className="relative pt-16 min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">

      {/* Decorative background circles — like watermarks on a certificate */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full opacity-30 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-200 rounded-full opacity-20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">

          {/* Left column — the pitch */}
          <div className="animate-fadeInUp">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              Trusted by Fortune 500 Companies
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Next-Gen{' '}
              <span className="gradient-text">Expertise For</span>{' '}
              Your Enterprise
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Deliver High-Performance, Personalised & Impactful Learning experiences
              to your Enterprise workforce at scale. Upskill teams with industry-ready programs.
            </p>

            {/* Lead capture form — like a "Get a quote" box at a shop */}
            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl font-semibold text-lg">
                ✅ Thank you! We'll reach out shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap shadow-lg shadow-blue-200"
                >
                  Get Started →
                </button>
              </form>
            )}

            <p className="mt-3 text-xs text-gray-400">No credit card required • Free demo available</p>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
              {stats.map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold text-blue-600">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — visual/illustration */}
          <div className="hidden lg:flex justify-center items-center animate-float">
            <div className="relative">
              {/* Main card */}
              <div className="bg-white rounded-2xl shadow-2xl p-8 w-80">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">🎓</div>
                  <div>
                    <div className="font-bold text-gray-900">Live Training Session</div>
                    <div className="text-xs text-gray-500">Data Science • In Progress</div>
                  </div>
                </div>
                <div className="space-y-3">
                  {['Module 1: Python Basics', 'Module 2: ML Fundamentals', 'Module 3: Deep Learning'].map((m, i) => (
                    <div key={m} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        i < 2 ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {i < 2 ? '✓' : i + 1}
                      </div>
                      <span className={`text-sm ${i < 2 ? 'text-gray-400 line-through' : 'text-gray-700 font-medium'}`}>{m}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>67%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div className="h-2 bg-blue-500 rounded-full w-2/3 transition-all" />
                  </div>
                </div>
              </div>

              {/* Floating badge — like a "Top Rated" sticker */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg px-3 py-2 flex items-center gap-2 text-sm font-semibold">
                <span>⭐</span> 4.9 Rating
              </div>
              <div className="absolute -bottom-4 -left-4 bg-blue-600 text-white rounded-xl shadow-lg px-3 py-2 text-sm font-semibold">
                🚀 Live Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
