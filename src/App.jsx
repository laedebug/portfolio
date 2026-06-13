import { useState, useEffect, useRef } from 'react'
import { supabase } from './supabase'

const projects = [
  {
    title: 'MemoryLane',
    desc: "A private couples app to store shared photos and track movies you've watched — or want to watch together. Built end-to-end with auth, file storage, and a collaborative watchlist.",
    stack: ['React', 'Supabase', 'Auth', 'Storage'],
    github: '#',
    live: '#',
  },
]

const skills = {
  'Design': ['UI/UX Design', 'Figma', 'Digital Prototyping', 'Graphic Design'],
  'Development': ['React', 'JavaScript', 'HTML & CSS', 'Vite'],
  'IT & Systems': ['Cybersecurity', 'CCNA Networking', 'Endpoint Security', 'System Mgmt'],
  'Tools & AI': ['AI Tools', 'Cloud Computing', 'Git & GitHub', 'Supabase'],
}

const highlights = ['React', 'UI/UX Design', 'Figma', 'AI Tools']

const certs = [
  'CCNA: Introduction to Networks',
  'CCNA: Switching, Routing & Wireless Essentials',
  'Cyber Threat Management',
  'Networking Essentials',
  'Ethical Hacker',
  'Endpoint Security',
  'UX/UI Essential for Building Better Websites',
  'Network Config & Troubleshooting Essentials',
  'Smart Tools, Smarter Futures: Practical AI for IT',
]

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function RevealSection({ children, style }) {
  const ref = useReveal()
  return <div ref={ref} className="reveal" style={style}>{children}</div>
}

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const { error } = await supabase
      .from('contact_messages')
      .insert([{ name: form.name, email: form.email, message: form.message }])
    if (error) {
      setStatus('error')
    } else {
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-orb orb1" />
      <div className="bg-orb orb2" />

      <nav>
        <a href="#hero" className="nav-logo">P.<span>H</span></a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main>
        {/* HERO */}
        <section id="hero">
          <div className="hero-badge">
            <div className="badge-dot" />
            Available for opportunities
          </div>
          <h1 className="hero-name">
            Prestine<br />
            <span className="line2">O. <span className="accent">Hayahay</span></span>
          </h1>
          <p className="hero-tagline">
            IT graduate blending design, development, and emerging technology — building things that are functional, thoughtful, and a little unexpected.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">View projects</a>
            <a href="mailto:hayahay.prestine@gmail.com" className="btn-ghost">Get in touch</a>
          </div>
          <div className="scroll-hint">
            <span className="scroll-text">Scroll</span>
            <div className="scroll-line" />
          </div>
        </section>

        <hr className="divider" />

        {/* ABOUT */}
        <section id="about">
          <RevealSection>
            <p className="s-label">About</p>
            <h2 className="s-title">Design × Tech × Drive</h2>
            <div className="about-grid">
              <div>
                <p className="about-p">I'm a BS Information Technology graduate from Our Lady of Fatima University, passionate about the intersection of design and technology.</p>
                <p className="about-p">During my internship at DICT, I contributed to the AMIS system and handled technical support — real hands-on experience in a government IT environment.</p>
                <p className="about-p">I thrive at the crossroads of creative and technical work — designing interfaces, building web features, and exploring cybersecurity and AI.</p>
              </div>
              <div className="stat-cards">
                <div className="stat-card"><div className="stat-label">Degree</div><div className="stat-val">BS Information Technology</div></div>
                <div className="stat-card"><div className="stat-label">School</div><div className="stat-val">OLFU · 2022–2026</div></div>
                <div className="stat-card"><div className="stat-label">Internship</div><div className="stat-val">DICT — Gov't IT</div></div>
                <div className="stat-card"><div className="stat-label">Location</div><div className="stat-val">Quezon City, PH</div></div>
              </div>
            </div>
          </RevealSection>
        </section>

        <hr className="divider" />

        {/* SKILLS */}
        <section id="skills">
          <RevealSection>
            <p className="s-label">Skills</p>
            <h2 className="s-title">What I work with</h2>
            <div className="skills-wrap">
              {Object.entries(skills).map(([group, items]) => (
                <div className="skill-group" key={group}>
                  <h4>{group}</h4>
                  <div className="tags">
                    {items.map(skill => (
                      <span className={`tag${highlights.includes(skill) ? ' hi' : ''}`} key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection style={{ marginTop: '3.5rem' }}>
            <p className="s-label">Certifications</p>
            <div className="certs-grid">
              {certs.map(cert => (
                <div className="cert" key={cert}>
                  <div className="cert-dot" />
                  {cert}
                </div>
              ))}
            </div>
          </RevealSection>
        </section>

        <hr className="divider" />

        {/* PROJECTS */}
        <section id="projects">
          <RevealSection>
            <p className="s-label">Projects</p>
            <h2 className="s-title">Things I've built</h2>
            <div className="projects-list">
              {projects.map(p => (
                <div className="project-card" key={p.title}>
                  <div className="project-head">
                    <h3 className="project-title">{p.title}</h3>
                    <div className="project-links">
                      {p.github !== '#' && <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                      {p.live !== '#' && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
                    </div>
                  </div>
                  <p className="project-desc">{p.desc}</p>
                  <div className="tags">
                    {p.stack.map(t => <span className="tag hi" key={t}>{t}</span>)}
                  </div>
                </div>
              ))}
              <div className="project-card placeholder">
                <p>More projects incoming ✦</p>
              </div>
            </div>
          </RevealSection>
        </section>

        <hr className="divider" />

        {/* CONTACT */}
        <section id="contact">
          <RevealSection>
            <p className="s-label">Contact</p>
            <h2 className="s-title">Let's connect</h2>
            <p className="contact-intro">
              Open to roles in UI/UX, web development, IT support, and related fields. Feel free to reach out — I'd love to hear from you.
            </p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" type="text" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} placeholder="What would you like to say?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
              </div>
              {status === 'success' && <p className="form-status success">Message sent! I'll get back to you soon.</p>}
              {status === 'error' && <p className="form-status error">Something went wrong. Try emailing me directly.</p>}
              <button className="btn-primary" type="submit" style={{ alignSelf: 'flex-start' }} disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
            <div className="socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="mailto:hayahay.prestine@gmail.com">hayahay.prestine@gmail.com</a>
            </div>
          </RevealSection>
        </section>
      </main>

      <footer>© 2026 Prestine O. Hayahay · Built with React & Netlify</footer>
    </>
  )
}
