import { useState, useEffect, useRef } from 'react'
import { supabase } from './supabase'

// ─── DATA ────────────────────────────────────────────
const THEMES = [
  { acc: '#7cffc4', acc2: '#a78bfa', label: 'Mint' },
  { acc: '#60a5fa', acc2: '#f472b6', label: 'Blue' },
  { acc: '#f472b6', acc2: '#fb923c', label: 'Pink' },
  { acc: '#fb923c', acc2: '#facc15', label: 'Orange' },
  { acc: '#facc15', acc2: '#4ade80', label: 'Yellow' },
  { acc: '#e2e8f0', acc2: '#94a3b8', label: 'Mono' },
]

const PROJECTS = [
  {
    num: '01', category: 'Full-Stack · Personal Project',
    title: 'MemoryLane',
    desc: "A private couples web app to store shared photos and collaboratively track movies you've watched — or want to watch. Features authentication, cloud file storage, and a real-time watchlist.",
    stack: ['React', 'Supabase', 'Auth', 'Storage', 'Vite'],
    github: '#', live: '#',
  },
  {
    num: '02', category: 'UI/UX · Design Project',
    title: 'AMIS Enhancement',
    desc: 'Contributed to UI improvements for the Asset Management Information System at DICT. Focused on inventory workflows, data entry forms, and overall usability for government staff.',
    stack: ['UI/UX', 'Government IT', 'System Design'],
    github: null, live: null, caseStudy: '#',
  },
]

const SKILLS = {
  'Design': ['UI/UX Design', 'Figma', 'Digital Prototyping', 'Graphic Design', 'Wireframing', 'User Research'],
  'Development': ['React', 'JavaScript', 'HTML & CSS', 'Vite', 'Git & GitHub', 'Supabase'],
  'IT & Security': ['Cybersecurity', 'CCNA Networking', 'Endpoint Security', 'Cyber Threat Mgmt', 'Ethical Hacking', 'Sys. Management'],
  'Tools & AI': ['AI Tools', 'Cloud Computing', 'Netlify', 'VSCode', 'Canva', 'MS Office'],
}
const HIGHLIGHTS = ['React', 'UI/UX Design', 'Figma', 'AI Tools']

const CERTS = [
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

const MARQUEE_ITEMS = ['UI/UX Design','Web Development','Cybersecurity','AI & Emerging Tech','Cloud Computing','Graphic Design','Digital Prototyping','Networking','System Management']

// ─── REVEAL HOOK ─────────────────────────────────────
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('vis'); obs.disconnect() } }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}
function R({ children, dir = '', style }) {
  const ref = useReveal()
  return <div ref={ref} className={`reveal${dir ? '-' + dir : ''}`} style={style}>{children}</div>
}

// ─── APP ─────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState(0)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)

  // apply theme
  useEffect(() => {
    const t = THEMES[theme]
    document.documentElement.style.setProperty('--acc', t.acc)
    document.documentElement.style.setProperty('--acc2', t.acc2)
    document.getElementById('bgGrid')?.style.setProperty('background-image',
      `linear-gradient(${t.acc}08 1px,transparent 1px),linear-gradient(90deg,${t.acc}08 1px,transparent 1px)`)
  }, [theme])

  // cursor
  useEffect(() => {
    const cur = document.getElementById('cur'), trail = document.getElementById('trail')
    let mx = 0, my = 0, tx = 0, ty = 0
    const onMove = e => { mx = e.clientX; my = e.clientY; cur.style.cssText += `;left:${mx-6}px;top:${my-6}px` }
    document.addEventListener('mousemove', onMove)
    const raf = setInterval(() => { tx += (mx - tx) * 0.12; ty += (my - ty) * 0.12; trail.style.cssText += `;left:${tx-18}px;top:${ty-18}px` }, 16)
    return () => { document.removeEventListener('mousemove', onMove); clearInterval(raf) }
  }, [])

  // parallax orbs
  useEffect(() => {
    const onMove = e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20, y = (e.clientY / window.innerHeight - 0.5) * 20
      document.getElementById('orb1')?.style.setProperty('transform', `translate(${x * 0.5}px,${y * 0.5}px)`)
      document.getElementById('orb2')?.style.setProperty('transform', `translate(${-x * 0.3}px,${-y * 0.3}px)`)
      document.getElementById('orb3')?.style.setProperty('transform', `translate(${x * 0.2}px,${y * 0.2}px)`)
    }
    document.addEventListener('mousemove', onMove)
    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  // project card glow
  const projRef = useRef(null)
  useEffect(() => {
    const cards = document.querySelectorAll('.proj-card:not(.placeholder)')
    const handlers = []
    cards.forEach(card => {
      const h = e => {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%')
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%')
      }
      card.addEventListener('mousemove', h); handlers.push([card, h])
    })
    return () => handlers.forEach(([c, h]) => c.removeEventListener('mousemove', h))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault(); setStatus('sending')
    const { error } = await supabase.from('contact_messages')
      .insert([{ name: form.name, email: form.email, message: `[${form.subject}] ${form.message}` }])
    if (error) { setStatus('error') } else {
      setStatus('success'); setForm({ name: '', email: '', subject: '', message: '' })
    }
  }

  const mq = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <>
      <div className="bg-wrap">
        <div className="bg-grid" id="bgGrid"></div>
        <div className="orb orb1" id="orb1"></div>
        <div className="orb orb2" id="orb2"></div>
        <div className="orb orb3" id="orb3"></div>
      </div>

      <div className="cursor" id="cur"></div>
      <div className="cursor-trail" id="trail"></div>

      {/* COLOR PANEL */}
      <div className="color-panel">
        <div className="color-panel-label">Theme</div>
        {THEMES.map((t, i) => (
          <div key={t.label} className={`color-swatch${theme === i ? ' active' : ''}`}
            style={{ background: t.acc, border: t.label === 'Mono' ? '1px solid #333' : undefined }}
            title={t.label} onClick={() => setTheme(i)} />
        ))}
      </div>

      <nav>
        <a href="#hero" className="nav-logo">Prestine <span>H.</span></a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="#contact" className="nav-cta">Hire me</a>
      </nav>

      <main>
        {/* HERO */}
        <section id="hero">
          <div className="hero-lines">
            {[200,140,80,200,100].map((w,i) => <div key={i} className="hero-line" style={{width:w}}/>)}
          </div>
          <div className="hero-badge"><div className="bdot"/>&nbsp;Open to full-time &amp; internship roles</div>
          <h1 className="hero-name">Prestine<br/><span className="stroke">O. <span className="acc">Hayahay</span></span></h1>
          <p className="hero-sub">IT graduate blending UI/UX design, web development, and cybersecurity — building digital experiences that are clean, purposeful, and human-centered.</p>
          <div className="hero-meta">
            {[['Location','Quezon City, PH'],['Degree','BS Information Technology'],['Experience','Internship · DICT Gov\'t'],['Interests','Design · AI · Security']].map(([l,v]) => (
              <div className="hero-meta-item" key={l}><div className="hero-meta-label">{l}</div><div className="hero-meta-val">{v}</div></div>
            ))}
          </div>
          <div className="hero-actions">
            <a href="#projects" className="btn-p">View my work</a>
            <a href="#contact" className="btn-g">Let's talk</a>
          </div>
          <div className="scroll-ind"><span>Scroll to explore</span><div className="scroll-bar"/></div>
        </section>

        {/* MARQUEE */}
        <div className="marquee-wrap">
          <div className="marquee-track">
            {mq.map((item, i) => (
              <span className="marquee-item" key={i}><span className="marquee-dot"/>{item}</span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="section-inner">
            <R><p className="sec-label">About me</p><h2 className="sec-title">Design meets<br/>technology.</h2></R>
            <div className="about-layout">
              <R dir="l">
                <p className="about-p">I'm a <span className="about-highlight">BS Information Technology</span> graduate from Our Lady of Fatima University, with a genuine passion for creating digital experiences that are both visually compelling and technically sound.</p>
                <p className="about-p">My background spans <span className="about-highlight">UI/UX design, web development, cybersecurity, and AI tools</span> — giving me a unique perspective that bridges the creative and the technical.</p>
                <p className="about-p">I'm a fast learner, detail-oriented, and thrive in collaborative environments. Whether wireframing a new interface, writing code, or analyzing network security, I bring the same curiosity and care to everything I do.</p>
                <p className="about-p">Outside of tech, I enjoy exploring design trends, watching films, and building personal projects that solve real problems.</p>
                <div className="exp-block">
                  <div className="exp-role">IT Intern</div>
                  <div className="exp-org">DICT — Department of Information and Communications Technology</div>
                  <div className="exp-date">February 12, 2026 – June 02, 2026 · Diliman, Quezon City</div>
                  {['Assisted in enhancing the AMIS (Asset Management Information System)','Provided technical support tasks across the General Services Division','Conducted asset inventory tagging, verification, and scanning operations','Collaborated with senior IT staff on system documentation and reporting'].map((item, i) => (
                    <div className="exp-item" key={i}><div className="exp-dot"/>{item}</div>
                  ))}
                </div>
              </R>
              <R dir="r">
                <div className="stat-grid">
                  {[['Degree','BS Information Technology'],['University','Our Lady of Fatima (2022–2026)'],['Internship','DICT Gov\'t IT Division'],['Location','Quezon City, Philippines'],['Focus Areas','Design · Dev · Security'],['Certs Earned','9 Industry Certifications']].map(([l,v]) => (
                    <div className="stat-card" key={l}><div className="stat-l">{l}</div><div className="stat-v">{v}</div></div>
                  ))}
                </div>
              </R>
            </div>
          </div>
        </section>

        <hr className="divider"/>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section-inner">
            <R><p className="sec-label">Skills &amp; tools</p><h2 className="sec-title">What I bring<br/>to the table.</h2><p className="sec-sub">A mix of creative and technical skills developed through coursework, self-learning, and real-world internship experience.</p></R>
            <div className="skills-layout reveal">
              {Object.entries(SKILLS).map(([group, items]) => (
                <div className="skill-col" key={group}>
                  <h4>{group}</h4>
                  <div className="tags">
                    {items.map(s => <span className={`tag${HIGHLIGHTS.includes(s) ? ' hi' : ''}`} key={s}>{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
            <R style={{marginTop:'3.5rem'}}>
              <p className="sec-label">Certifications</p>
              <div className="certs-grid">
                {CERTS.map(c => <div className="cert" key={c}><div className="cdot"/>{c}</div>)}
              </div>
            </R>
          </div>
        </section>

        <hr className="divider"/>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="section-inner">
            <R><p className="sec-label">Projects</p><h2 className="sec-title">Things I've<br/>actually built.</h2><p className="sec-sub">Real projects, built with real tools. From personal ideas to practical applications.</p></R>
            <div className="projects-grid reveal" ref={projRef}>
              {PROJECTS.map(p => (
                <div className="proj-card" key={p.title}>
                  <div className="proj-num">{p.num}</div>
                  <div className="proj-tag-top">{p.category}</div>
                  <div className="proj-title">{p.title}</div>
                  <p className="proj-desc">{p.desc}</p>
                  <div className="tags" style={{marginBottom:'1.25rem'}}>
                    {p.stack.map(t => <span className="tag hi" key={t}>{t}</span>)}
                  </div>
                  <div className="proj-links">
                    {p.github && <a className="proj-link" href={p.github}>GitHub ↗</a>}
                    {p.live && <a className="proj-link" href={p.live}>Live Demo ↗</a>}
                    {p.caseStudy && <a className="proj-link" href={p.caseStudy}>Case Study ↗</a>}
                  </div>
                </div>
              ))}
              <div className="proj-card placeholder">
                <div style={{fontFamily:"var(--fd)",fontSize:'2rem',fontWeight:800,opacity:0.15}}>03</div>
                <p>Next project incoming</p><span>Currently building something new ✦</span>
              </div>
              <div className="proj-card placeholder">
                <div style={{fontFamily:"var(--fd)",fontSize:'2rem',fontWeight:800,opacity:0.15}}>04</div>
                <p>Coming soon</p><span>Watch this space ✦</span>
              </div>
            </div>
          </div>
        </section>

        <hr className="divider"/>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="section-inner">
            <R><p className="sec-label">Contact</p><h2 className="sec-title">Let's work<br/>together.</h2></R>
            <div className="contact-layout">
              <R dir="l">
                <div className="avail-badge"><div className="bdot"/>&nbsp;Currently available for opportunities</div>
                <p className="about-p">I'm open to full-time roles, internships, freelance projects, and collaborations in UI/UX design, web development, or IT-related fields.</p>
                <p className="about-p">Whether you have a project in mind or just want to connect, my inbox is always open.</p>
                <div className="contact-info" style={{marginTop:'2rem'}}>
                  <div className="contact-item"><div className="ci-label">Email</div><div className="ci-val"><a href="mailto:hayahay.prestine@gmail.com">hayahay.prestine@gmail.com</a></div></div>
                  <div className="contact-item"><div className="ci-label">Phone</div><div className="ci-val"><a href="tel:+639946087385">+63 994 608 7385</a></div></div>
                  <div className="contact-item"><div className="ci-label">Location</div><div className="ci-val">Sta. Lucia, Novaliches, Quezon City</div></div>
                </div>
                <div className="socials" style={{marginTop:'2rem'}}>
                  <a href="https://github.com/" target="_blank" rel="noreferrer" className="soc">GitHub</a>
                  <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="soc">LinkedIn</a>
                  <a href="#" className="soc">Behance</a>
                </div>
              </R>
              <R dir="r">
                <form className="form-wrap" onSubmit={handleSubmit}>
                  <div className="f-row">
                    <div className="f-grp"><label>Name</label><input type="text" placeholder="Your full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
                    <div className="f-grp"><label>Email</label><input type="email" placeholder="your@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></div>
                  </div>
                  <div className="f-grp"><label>Subject</label><input type="text" placeholder="What's this about?" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></div>
                  <div className="f-grp"><label>Message</label><textarea rows={5} placeholder="Tell me about your project or opportunity..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required/></div>
                  {status==='success' && <p className="f-status ok">Message sent! I'll get back to you soon.</p>}
                  {status==='error' && <p className="f-status err">Something went wrong. Please email me directly.</p>}
                  <button className="btn-p" type="submit" style={{alignSelf:'flex-start'}} disabled={status==='sending'}>
                    {status==='sending' ? 'Sending…' : 'Send message'}
                  </button>
                </form>
              </R>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-l">© 2026 Prestine O. Hayahay · Built with React &amp; Netlify</div>
        <div className="footer-r">P.<span>H</span></div>
      </footer>
    </>
  )
}
