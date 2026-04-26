// page.js = the "Director" file.
// Like a stage manager who tells each actor when to appear.
// All sections are imported and stacked in order, top to bottom.

import Navbar            from './components/Navbar'
import Hero              from './components/Hero'
import Partners          from './components/Partners'
import AccredianEdge     from './components/AccredianEdge'
import DomainExpertise   from './components/DomainExpertise'
import CourseSegmentation from './components/CourseSegmentation'
import CATFramework      from './components/CATFramework'
import HowWeDeliver      from './components/HowWeDeliver'
import Testimonials      from './components/Testimonials'
import FAQ               from './components/FAQ'
import Contact           from './components/Contact'
import Footer            from './components/Footer'

export default function Home() {
  return (
    <main>
      {/* 1. Navigation — always on top */}
      <Navbar />

      {/* 2. Hero — the grand entrance */}
      <Hero />

      {/* 3. Partner logos — credibility boost */}
      <Partners />

      {/* 4. What makes us different */}
      <AccredianEdge />

      {/* 5. What subjects we cover */}
      <DomainExpertise />

      {/* 6. Who is each course for */}
      <CourseSegmentation />

      {/* 7. Our teaching methodology */}
      <CATFramework />

      {/* 8. Our delivery process + results */}
      <HowWeDeliver />

      {/* 9. What clients say */}
      <Testimonials />

      {/* 10. Common doubts answered */}
      <FAQ />

      {/* 11. Final CTA — capture the lead */}
      <Contact />

      {/* 12. Footer — links and legal */}
      <Footer />
    </main>
  )
}
