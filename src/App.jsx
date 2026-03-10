import { useState, useEffect } from 'react'
import './App.css'

/* ═══ Navbar ═══ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav-brand">Annetta Aesthetics</a>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="menu">
        <span /><span /><span />
      </button>
      <ul className={`nav-links ${open ? 'open' : ''}`}>
        <li><a href="#hero" onClick={() => setOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
        <li><a href="#services" onClick={() => setOpen(false)}>Services</a></li>
        <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
      </ul>
    </header>
  )
}

/* ═══ Hero ═══ */
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <span className="hero-badge">London Aesthetic Clinic</span>
        <h1>Unveil Your<br /><span className="gold">Inner Glow</span></h1>
        <p className="hero-sub">
          Medically led treatments with a focus on safety, precision, and professional care.
        </p>
        <div className="hero-btns">
          <a href="tel:+447445399509" className="btn-primary">Book Consultation</a>
          <a href="#services" className="btn-outline">Our Services</a>
        </div>
      </div>
    </section>
  )
}

/* ═══ About ═══ */
function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80"
              alt="Aesthetic clinic"
            />
          </div>
          <div className="about-text">
            <p className="section-label">About Us</p>
            <h2 className="section-title">Dr. Abosede Adesola Ogunleye</h2>
            <div className="divider" style={{ margin: '1rem 0' }} />
            <p>
              GP &amp; Aesthetic Clinician with years of experience delivering medically-led
              aesthetic treatments. At Annetta Aesthetics, every treatment is personalised to
              enhance your natural beauty while prioritising your safety and comfort.
            </p>
            <p>
              Based in London, we combine clinical expertise with an artistic eye to deliver
              results that are balanced, refined, and uniquely yours.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>500+</h3>
                <span>Happy Clients</span>
              </div>
              <div className="stat">
                <h3>NHS</h3>
                <span>Trained GP</span>
              </div>
              <div className="stat">
                <h3>5★</h3>
                <span>Rated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══ Services (from PDF data) ═══ */
const services = [
  {
    icon: '💉',
    title: 'Dermal Fillers',
    desc: 'Restore volume, enhance contours, and achieve balanced, natural results tailored to your facial anatomy.',
    areas: ['Lips', 'Cheeks', 'Jawline', 'Chin', 'Tear Trough'],
    price: 'From £150',
    type: 'price',
  },
  {
    icon: '✨',
    title: 'Anti-Wrinkle Treatments',
    desc: 'Soften fine lines while preserving your natural expressions. Treatments available for both women and men.',
    areas: ['Forehead', 'Frown Lines', 'Crow\'s Feet'],
    price: 'Starting from £110',
    type: 'price',
  },
  {
    icon: '🔬',
    title: 'Advanced Treatments',
    desc: 'Specialist procedures for targeted concerns, delivered with precision and clinical expertise.',
    areas: ['Hyperhidrosis (Underarm Sweating)', 'Masseter (Jaw Slimming & Teeth Grinding Relief)'],
    price: 'Consultation Required',
    type: 'consultation',
  },
]

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header">
          <p className="section-label">What We Offer</p>
          <h2 className="section-title">Our Services</h2>
          <div className="divider" />
          <p>Personalised aesthetic treatments designed to enhance your natural beauty with medical precision.</p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card fade-section" key={i}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="service-areas">
                {s.areas.map((a, j) => <li key={j}>{a}</li>)}
              </ul>
              {s.type === 'price' ? (
                <span className="price-badge">{s.price}</span>
              ) : (
                <span className="consultation-badge">{s.price}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══ Why Choose Us ═══ */
const reasons = [
  { icon: '🩺', title: 'Medically Led', text: 'All treatments delivered by a qualified GP with clinical precision.' },
  { icon: '🎯', title: 'Personalised Care', text: 'Every treatment plan is tailored to your unique facial anatomy.' },
  { icon: '🛡️', title: 'Safety First', text: 'We uphold the highest medical standards for your comfort and safety.' },
  { icon: '🌟', title: 'Natural Results', text: 'Subtle enhancements that bring out the best version of you.' },
]

function WhyUs() {
  return (
    <section className="why-us">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <p className="section-label">Why Annetta Aesthetics</p>
          <h2 className="section-title">Your Beauty, Our Expertise</h2>
          <div className="divider" />
        </div>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div className="why-item fade-section" key={i}>
              <span className="why-icon">{r.icon}</span>
              <h4>{r.title}</h4>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══ CTA ═══ */
function CTA() {
  return (
    <section className="cta">
      <div className="container cta-content">
        <p className="section-label">Ready to Glow?</p>
        <h2>Book Your Consultation Today</h2>
        <p>Take the first step towards unveiling your inner glow. Call or message us to schedule your personalised consultation.</p>
        <a href="tel:+447445399509" className="cta-phone">+44 7445 399 509</a>
        <a href="tel:+447445399509" className="btn-primary">Book Now</a>
        <p className="cta-note">A 20% non-refundable deposit is required to secure your appointment.</p>
      </div>
    </section>
  )
}

/* ═══ Contact ═══ */
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <p className="section-label">Get in Touch</p>
          <h2 className="section-title">Contact Us</h2>
          <div className="divider" />
        </div>
        <div className="contact-grid">
          <div className="contact-card fade-section">
            <span className="contact-icon">📞</span>
            <h4>Phone</h4>
            <a href="tel:+447445399509">+44 7445 399 509</a>
          </div>
          <div className="contact-card fade-section">
            <span className="contact-icon">✉️</span>
            <h4>Email</h4>
            <a href="mailto:annettaaesthetics@gmail.com">annettaaesthetics@gmail.com</a>
          </div>
          <div className="contact-card fade-section">
            <span className="contact-icon">📸</span>
            <h4>Instagram</h4>
            <a href="https://instagram.com/annettaaesthetics" target="_blank" rel="noreferrer">@annettaaesthetics</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══ Footer ═══ */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} <span className="gold">Annetta Aesthetics</span>. All rights reserved | <span className="gold">Designed By: OCS Technologies</span></p>
      </div>
    </footer>
  )
}

/* ═══ App ═══ */
function App() {
  /* Intersection Observer for fade-in animations */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
      },
      { threshold: 0.15 }
    )
    document.querySelectorAll('.fade-section').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <CTA />
      <Contact />
      <Footer />
    </>
  )
}

export default App
