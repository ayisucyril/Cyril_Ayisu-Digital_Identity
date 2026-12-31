import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BookOpen, Check,
  Code2, Copy, Download, FileText, GraduationCap, Globe2,
  Linkedin, Mail, MapPin, Menu, Monitor, Network,
  Send, Shield, Sparkles, Terminal, X, Github, Facebook, BriefcaseBusiness,
} from 'lucide-react'
import content from './data/content.json'

const { profile, projects, experience, skills, articles, achievements } = content
const nav = [
  ['Home', 'home'], ['About', 'about'], ['Experience', 'experience'],
  ['Skills', 'skills'], ['Projects', 'projects'], ['Insights', 'insights'], ['Contact', 'contact'],
]
const skillIcons = { network: Network, shield: Shield, terminal: Terminal, code: Code2, spark: Sparkles }

function Brand() {
  return <Link to="/#home" className="brand" aria-label="Cyril Ayisu, home">
    <span className="brand-mark" aria-hidden="true"><span>C</span><span>A</span></span>
    <span>Cyril <b>Ayisu</b><i>.</i></span>
  </Link>
}

function Navigation() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => { setOpen(false) }, [location])
  useEffect(() => {
    if (location.pathname !== '/') return
    const update = () => {
      let current = 'home'
      for (const [, id] of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 150) current = id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [location.pathname])
  return <header className="header">
    <div className="header-inner shell">
      <Brand />
      <nav className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        {nav.map(([label, id]) => <Link key={id} to={'/#' + id}
          className={location.pathname === '/' && active === id ? 'nav-link active' : 'nav-link'}
          aria-current={location.pathname === '/' && active === id ? 'location' : undefined}
          onClick={() => {
            setOpen(false)
            if (location.pathname === '/' && (location.hash === '#' + id || (id === 'home' && !location.hash))) {
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
            }
          }}>
          {label}
        </Link>)}
        <span className="nav-divider" />
        {profile.cv ? <a className="cv-button" href={profile.cv} download><Download size={16} /> Download CV</a> :
          <button className="cv-button" disabled title="CV will be available when supplied"><Download size={16} /> Download CV</button>}
      </nav>
      <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}
        onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
  return null
}

function Hero() {
  return <section id="home" className="hero">
    <div className="shell hero-grid">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> Hello, I’m</div>
        <h1>CYRIL AYISU<span className="name-dot">.</span></h1>
        <p className="hero-role">{profile.title.split(' | ').map((part, index) => <span key={part}>{index > 0 && <span className="role-divider"> | </span>}{part}</span>)}</p>
        <p className="hero-description">Passionate about technology, innovation and developing practical digital solutions. Exploring the world of ICT through continuous learning, hands-on experience and meaningful projects.</p>
        <div className="hero-actions">
          <Link to="/#projects" className="button primary">Explore My Work <ArrowRight size={18} /></Link>
          <Link to="/#contact" className="button secondary"><Mail size={18} /> Get In Touch</Link>
        </div>
      <div className="hero-location"><MapPin size={16} /> Based in {profile.location} <span className="location-rule" /> ICT Portfolio</div>
      </div>
      <div className="portrait-stage">
        <div className="portrait-grid" aria-hidden="true" />
        <div className="portrait-outline" aria-hidden="true" />
        <div className="portrait-frame"><img src="/images/profile.jpg" alt="Portrait of Cyril Ayisu in a suit" fetchPriority="high" /></div>
        <div className="portrait-caption"><span className="caption-icon"><GraduationCap size={23} /></span>
          <span><strong>{profile.institution}</strong><small>B.Tech in ICT · Level 400</small></span>
        </div>
      </div>
    </div>
    <div className="shell hero-bottom"><Link to="/#about" className="scroll-link"><span><ArrowDown size={16} /></span> Scroll to explore</Link>
      <div className="hero-index"><b>01</b><i /> <span>Portfolio</span></div></div>
  </section>
}

function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) {
  return <div className="section-heading">
    <div className="eyebrow section-label"><span>{number}</span><i />{label}</div>
    <h2>{title}</h2>{description && <p>{description}</p>}
  </div>
}

function About() {
  return <section id="about" className="section about-section"><div className="shell">
    <SectionHeading number="01" label="About" title="A curiosity for technology." />
    <div className="about-grid">
      <div className="bio">
        <p>I’m Cyril Ayisu, an Information and Communication Technology enthusiast currently pursuing a Bachelor of Technology at Ho Technical University, Ghana.</p>
        <p>I’m drawn to how technology works and how it can solve practical problems. Through academic learning, independent research and hands-on projects, I’m developing my understanding of networking, Linux systems, cybersecurity and software development.</p>
        <p>My goal is to grow into a capable technology professional and contribute to meaningful digital solutions.</p>
      </div>
      <aside className="education-card">
        <div className="card-kicker"><GraduationCap size={19} /> Education</div>
        <h3>{profile.institution}</h3>
        <p>{profile.programme}</p>
        <div className="education-meta"><span>{profile.department} Department</span><span className="status"><i /> Currently pursuing</span></div>
        <div className="education-foot">Expected completion <strong>{profile.graduation}</strong></div>
      </aside>
    </div>
  </div></section>
}

function Experience() {
  return <section id="experience" className="section muted"><div className="shell">
    <SectionHeading number="02" label="Experience" title="Professional exposure." description="Practical experience in ICT environments and digital operations." />
    <div className="timeline">{experience.map(item => <article className="timeline-item" key={item.short}>
      <div className="timeline-dot"><BriefcaseBusiness size={18} /></div>
      <div className="experience-card">
        <div className="card-top"><span className="eyebrow">{item.type}</span><span className="tag">{item.short}</span></div>
        <h3>{item.role}</h3><p className="organisation">{item.organisation}</p>
        <p>{item.description}</p>
        {item.responsibilities.length > 0 && <ul>{item.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>}
        <div className="small-meta"><MapPin size={15} /> {item.location}{item.dates && <span> · {item.dates}</span>}</div>
      </div>
    </article>)}</div>
  </div></section>
}

function Skills() {
  return <section id="skills" className="section"><div className="shell">
    <SectionHeading number="03" label="Skills & interests" title="Areas of technical growth." description="A developing set of interests shaped by study, practice and exploration." />
    <div className="skills-grid">{skills.map(skill => {
      const Icon = skillIcons[skill.icon as keyof typeof skillIcons] || Monitor
      return <article className="skill-card" key={skill.name}><span className="icon-box"><Icon size={23} /></span>
        <h3>{skill.name}</h3><ul>{skill.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </article>
    })}</div>
  </div></section>
}

function ProjectVisual({ type, image }: { type: string; image: string }) {
  if (image) return <div className="project-visual"><img src={image} alt="Project screenshot" loading="lazy" /></div>
  return <div className={'project-visual visual-' + type} aria-label="Concept illustration" role="img">
    <div className="visual-grid" />
    {type === 'analysis' ? <svg viewBox="0 0 320 150" aria-hidden="true">
      <rect x="48" y="20" width="224" height="111" rx="10" fill="white" stroke="#a6bff3" />
      <path d="M66 106H253M66 83H253M66 60H253" stroke="#e2eaff" />
      <path d="m68 100 28-19 26 8 30-34 26 12 24-25 25 13 26-24" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="202" cy="42" r="5" fill="#2563eb" stroke="white" strokeWidth="2" />
    </svg> : type === 'layers' ? <svg viewBox="0 0 320 150" aria-hidden="true">
      <path d="m77 92 83 36 83-36-83-36z" fill="#c6d7fc" stroke="#7299eb" />
      <path d="m77 77 83 36 83-36-83-36z" fill="#e0eaff" stroke="#7299eb" />
      <path d="m77 60 83 36 83-36-83-36z" fill="white" stroke="#7299eb" />
      <path d="m128 60 32-14 32 14-32 14z" fill="#8daff6" />
    </svg> : <svg viewBox="0 0 320 150" aria-hidden="true">
      <rect x="67" y="30" width="146" height="77" rx="12" fill="white" stroke="#91b0ed" />
      <path d="M88 53h94m-94 15h71m-71 15h48" stroke="#b7cdf8" strokeWidth="5" strokeLinecap="round" />
      <path d="M175 76h60q10 0 10 10v21q0 10-10 10h-13l-14 12v-12h-33q-10 0-10-10V86q0-10 10-10" fill="#2563eb" />
      <path d="M184 96h42" stroke="white" strokeWidth="4" strokeLinecap="round" />
    </svg>}
  </div>
}

function Projects() {
  return <section id="projects" className="section muted"><div className="shell">
    <SectionHeading number="04" label="Projects" title="Selected work." description="A look at practical ideas and systems currently in development." />
    <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.slug}>
      <ProjectVisual type={project.visual} image={project.image} />
      <div className="project-body"><div className="card-top"><span className="eyebrow">{project.category}</span><span className="status"><i />{project.status}</span></div>
        <h3>{project.name}</h3><p>{project.description}</p>
        <Link className="text-link" to={'/projects/' + project.slug}>View Project <ArrowRight size={17} /></Link>
      </div>
    </article>)}</div>
  </div></section>
}

function Insights() {
  return <section id="insights" className="section"><div className="shell">
    <SectionHeading number="05" label="Writing" title="Insights & Publications" description="Notes on ICT, digital innovation and the process of learning technology." />
    <div className="articles-grid">{articles.map((article, index) => <article className="article-card" key={article.slug}>
      <div className="article-icon">{index % 2 ? <Globe2 size={23} /> : <BookOpen size={23} />}</div>
      <div className="eyebrow">{article.category}</div><h3>{article.title}</h3><p>{article.summary}</p>
      <Link className="text-link" to={'/insights/' + article.slug}>Read article <ArrowRight size={17} /></Link>
    </article>)}</div>
  </div></section>
}

function Achievements() {
  return <section id="achievements" className="section muted"><div className="shell">
    <SectionHeading number="06" label="Milestones" title="Certifications & Achievements" />
    {achievements.length === 0 ? <div className="empty-card"><span className="icon-box"><FileText size={23} /></span>
      <div><h3>Section being updated</h3><p>Certifications, training and academic milestones will be added here as they become available.</p></div></div> :
      <div className="articles-grid">{achievements.map((item: { title: string; issuer: string; date: string; image?: string }) =>
        <article className="article-card" key={item.title}>{item.image && <img src={item.image} alt="" loading="lazy" />}<h3>{item.title}</h3><p>{item.issuer} · {item.date}</p></article>)}</div>}
  </div></section>
}

function Contact() {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const [notice, setNotice] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
    if (profile.email) {
      window.location.href = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(String(data.get('subject')))}&body=${encodeURIComponent(body)}`
      setNotice('Your email app was requested. Please send the draft there.')
    } else {
      setDraft(`Subject: ${data.get('subject')}\n\n${body}`)
      setCopied(false)
    }
  }
  async function copyDraft() {
    try { await navigator.clipboard.writeText(draft); setCopied(true) }
    catch { setNotice('Copy is unavailable in this browser. Select the draft text to copy it.') }
  }
  const socials = [
    { label: 'LinkedIn', url: profile.linkedin, icon: Linkedin },
    { label: 'Facebook', url: profile.facebook, icon: Facebook },
    { label: 'GitHub', url: profile.github, icon: Github },
  ]
  return <section id="contact" className="section"><div className="shell">
    <SectionHeading number="07" label="Contact" title="Let’s connect." description="Open to professional connections, collaboration and technology opportunities." />
    <div className="contact-grid"><div className="contact-info">
      <h3>Start a conversation</h3><p>For professional enquiries or to discuss a project, use the form to prepare an email.</p>
      <div className="contact-line"><Mail size={19} />{profile.email ? <a href={'mailto:' + profile.email}>{profile.email}</a> : <span>Email address <small>Not yet provided</small></span>}</div>
      <div className="social-list">{socials.map(({ label, url, icon: Icon }) => url ?
        <a key={label} href={url} target="_blank" rel="noreferrer"><Icon size={17} />{label}<ArrowUpRight size={14} /></a> :
        <span key={label} className="social-placeholder"><Icon size={17} />{label}<small>Pending</small></span>)}</div>
    </div>
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row"><label>Full name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label></div>
      <label>Subject<input name="subject" required maxLength={160} placeholder="What is this about?" /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="Write your message here…" /></label>
      <button className="button primary" type="submit">Send Message <Send size={17} /></button>
      <p className="form-note">{profile.email ? 'Opens your email app with a prepared draft.' : 'Email is not configured yet. This form prepares a copyable draft.'}</p>
      {notice && <p className="form-notice" role="status">{notice}</p>}
      {draft && <div className="draft-box" role="status"><strong>Draft prepared</strong><p>No message has been sent. Copy this draft for later use.</p>
        <textarea readOnly value={draft} rows={5} aria-label="Prepared email draft" />
        <div className="draft-actions"><button type="button" className="text-link" onClick={copyDraft}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : 'Copy draft'}</button>
          <button type="button" className="text-link" onClick={() => setDraft('')}>Close</button></div></div>}
    </form></div>
  </div></section>
}

function Home() {
  return <><Hero /><About /><Experience /><Skills /><Projects /><Insights /><Achievements /><Contact /></>
}

function Detail({ kind }: { kind: 'project' | 'article' }) {
  const { pathname } = useLocation()
  const slug = pathname.split('/').filter(Boolean).at(-1)
  const project = kind === 'project' ? projects.find(p => p.slug === slug) : undefined
  const article = kind === 'article' ? articles.find(a => a.slug === slug) : undefined
  useEffect(() => {
    const title = project?.name || article?.title
    document.title = title ? `${title} | Cyril Ayisu` : 'Page not found | Cyril Ayisu'
    return () => { document.title = 'Cyril Ayisu | ICT Enthusiast & Aspiring Technology Professional' }
  }, [project, article])
  if (!project && !article) return <NotFound />
  return <main className="detail shell">
    <Link className="text-link back-link" to={kind === 'project' ? '/#projects' : '/#insights'}><ArrowLeft size={17} /> Back to {kind === 'project' ? 'projects' : 'insights'}</Link>
    <div className="eyebrow section-label"><span>{kind === 'project' ? 'Project' : 'Article'}</span><i />{project?.category || article?.category}</div>
    <h1>{project?.name || article?.title}</h1>
    {project && <><p className="detail-lead">{project.description}</p><ProjectVisual type={project.visual} image={project.image} />
      <div className="detail-facts"><div><small>Status</small><strong>{project.status}</strong></div>
        <div><small>Technologies</small><strong>{project.technologies.join(', ') || 'To be confirmed'}</strong></div></div>
      <div className="detail-links">{project.repository ? <a className="button secondary" href={project.repository} target="_blank" rel="noreferrer"><Github size={17} /> Repository</a> : <span>Repository link pending</span>}
        {project.demo ? <a className="button secondary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a> : <span>Live demo link pending</span>}</div>
    </>}
    {article && <><p className="detail-lead">{article.summary}</p><div className="reading">{article.paragraphs.map(p => <p key={p}>{p}</p>)}</div></>}
  </main>
}

function NotFound() {
  return <main className="not-found shell"><div className="eyebrow">404 / Page not found</div><h1>Page not found.</h1>
    <p>The page you’re looking for may have moved or may not exist.</p><Link to="/#home" className="button primary"><ArrowLeft size={17} /> Back to home</Link></main>
}

function Footer() {
  return <footer className="footer"><div className="shell footer-inner"><Brand />
    <span>© {new Date().getFullYear()} Cyril Ayisu</span>
    <Link className="text-link" to="/#home"><ArrowUp size={16} /> Back to top</Link></div></footer>
}

function Layout({ children }: { children: ReactNode }) {
  return <><a className="skip-link" href="#main">Skip to content</a><ScrollManager /><Navigation /><div id="main">{children}</div><Footer /></>
}

export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<main><Home /></main>} />
    <Route path="/projects/:slug" element={<Detail kind="project" />} />
    <Route path="/insights/:slug" element={<Detail kind="article" />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Layout>
}
