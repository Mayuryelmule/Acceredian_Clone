// Footer = the "bottom shelf" of the website with all useful links,
// legal info, and social media — like the back of a product package.
export default function Footer() {
  const links = {
    'Company':   ['About Us', 'Careers', 'Press', 'Blog'],
    'Programs':  ['Data Science', 'AI & ML', 'Leadership', 'Product Management'],
    'Support':   ['Contact Us', 'Help Center', 'Privacy Policy', 'Terms of Service'],
  }

  const socials = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter',  icon: '🐦', href: '#' },
    { name: 'YouTube',  icon: '▶️', href: '#' },
    { name: 'Instagram',icon: '📷', href: '#' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-white font-bold text-lg">accredian</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Delivering Next-Gen Expertise to enterprises across the globe
              through cutting-edge, customised learning programs.
            </p>
            <div className="flex gap-3">
              {socials.map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center text-sm hover:bg-blue-600 transition-colors"
                  title={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4">{title}</h4>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm hover:text-blue-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Accredian. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
