import { useState } from 'react'
import { supabase } from './supabase'

const projects = [
  {
    title: 'MemoryLane',
    desc: 'A private couples app to store shared photos and track movies you\'ve watched together or plan to watch. Built as a real-world full-stack project with auth, file storage, and a collaborative watchlist.',
    stack: ['React', 'Supabase', 'Storage', 'Auth'],
    github: '#',
    live: '#',
  },
  // Add more projects here as you build them
]

const skills = {
  'Design': ['UI/UX Design', 'Figma', 'Digital Prototyping', 'Graphic Design'],
  'Development': ['HTML & CSS', 'JavaScript', 'React', 'Web Development'],
  'IT & Systems': ['Cybersecurity Essentials', 'Networking (CCNA)', 'System Management', 'Endpoint Security'],
  'Tools & AI': ['AI Tools', 'Cloud Computing', 'Git & GitHub', 'VSCode'],
}

const certs = [
  'CCNA: Introduction to Networks',
  'CCNA: Switching, Routing & Wireless Essentials',
  'Cyber Threat Management',
  'Networking Essentials',
  'Ethical Hacker',
  'Endpoint Security',
  'UX/UI Essential for Building Better Websites',
  'Network Configuration & Troubleshooting Essentials',
  'Smart Tools, Smarter Futures: Practical AI for IT Leaders',
]

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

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
      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <a href="#hero" className="nav-logo">P. Hayahay</a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section id="hero">
          <p className="hero-eyebrow">IT Graduate · Quezon City, PH</p>
          <h1 className="hero-name">
            Prestine<br />
            <span>Hayahay.</span>
          </h1>
          <p className="hero-tagline">
            Bridging design, development, and technology — building interfaces and systems that are thoughtful, functional, and human.
          </p>
          <a href="#projects" className="hero-cta">View my work</a>
        </section>

        {/* ABOUT */}
        <section id="about">
          <p className="section-label">About</p>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a BS Information Technology graduate from Our Lady of Fatima University, with a genuine interest in the intersection of design and technology.
              </p>
              <p>
                During my internship at DICT, I worked on enhancing the Asset Management Information System and handled technical support tasks — giving me real hands-on experience in a government IT environment.
              </p>
              <p>
                I'm drawn to work where I can contribute creatively — whether that's designing a clean interface, building a web feature, or solving a system problem.
              </p>
            </div>
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Degree</span>
                <span className="detail-value">BS Information Technology</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">School</span>
                <span className="detail-value">Our Lady of Fatima University (2022–2026)</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Internship</span>
                <span className="detail-value">DICT — General Services Division</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Interests</span>
                <span className="detail-value">UI/UX · Cloud · AI Tools · Cybersecurity</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">hayahay.prestine@gmail.com</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <p className="section-label">Skills</p>
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-group" key={group}>
                <h4>{group}</h4>
                <div className="skill-tags">
                  {items.map(skill => (
                    <span className="tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <p className="section-label">Certifications</p>
            <div className="certs-list">
              {certs.map(cert => (
                <div className="cert-item" key={cert}>
                  <div className="cert-dot" />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <p className="section-label">Projects</p>
          <div className="projects-grid">
            {projects.map(project => (
              <div className="project-card" key={project.title}>
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-links">
                    {project.github !== '#' && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                    {project.live !== '#' && <a href={project.live} target="_blank" rel="noreferrer">Live ↗</a>}
                  </div>
                </div>
                <p className="project-desc">{project.desc}</p>
                <div className="project-stack">
                  {project.stack.map(tech => (
                    <span className="tag accent" key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            ))}
            {projects.length < 3 && (
              <div className="project-card" style={{ borderStyle: 'dashed', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '120px' }}>
                <p style={{ color: 'var(--muted)', fontSize: '13px', textAlign: 'center' }}>More projects coming soon.</p>
              </div>
            )}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <p className="section-label">Contact</p>
          <p className="contact-intro">
            Open to roles in IT, UI/UX, web development, or related fields. Feel free to reach out — I'd love to connect.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={5}
                placeholder="What would you like to say?"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            {status === 'success' && (
              <p className="form-status success">Message sent! I'll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="form-status error">Something went wrong. Please try emailing me directly.</p>
            )}
            <button className="submit-btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:hayahay.prestine@gmail.com">Email</a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Prestine O. Hayahay · Built with React & Netlify</p>
      </footer>
    </>
  )
}
