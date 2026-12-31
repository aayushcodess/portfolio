import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useScroll } from 'motion/react'
import { Github, Linkedin, Mail, ArrowUpRight, ExternalLink, Coffee, ChevronDown } from 'lucide-react'
import { profile, focus, stack, projects, experience, education} from './data'

const NAV = ['Home', 'About', 'Education', 'Projects', 'Experience', 'Contact']
const fade = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] } } }

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} transition={{ delay }}>{children}</motion.div>
}
function Heading({ k, children }) {
  return <Reveal className="mb-12"><p className="font-mono text-sm text-lime mb-3">// {k}</p><h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">{children}</h2></Reveal>
}
const Section = ({ id, children }) => <section id={id} className="mx-auto max-w-6xl px-6 py-24 md:py-32">{children}</section>

function Pixel({ className = '' }) {
  const r = (x, y, w, h, f) => <rect x={x} y={y} width={w} height={h} fill={f} />
  return (
    <svg viewBox="0 0 16 14" className={className} shapeRendering="crispEdges" role="img" aria-label="Pixel-art computer">
      {r(1, 1, 14, 9, '#23262b')}{r(2, 2, 12, 7, '#0b0c0d')}
      {r(3, 3, 5, 1, '#c6ff3d')}{r(3, 5, 8, 1, '#b9a7f5')}
      <rect x="3" y="7" width="1" height="1" fill="#c6ff3d"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" /></rect>
      {r(6, 10, 4, 1, '#23262b')}{r(4, 11, 8, 2, '#23262b')}{r(5, 12, 6, 1, '#8b8f98')}
    </svg>
  )
}

function CursorGlow() {
  const x = useMotionValue(-200), y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 200, damping: 30 }), sy = useSpring(y, { stiffness: 200, damping: 30 })
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setOn(true)
    const m = e => { x.set(e.clientX - 150); y.set(e.clientY - 150) }
    window.addEventListener('pointermove', m, { passive: true })
    return () => window.removeEventListener('pointermove', m)
  }, [])
  if (!on) return null
  return <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-0 h-[300px] w-[300px] rounded-full bg-lime/10 blur-3xl" style={{ x: sx, y: sy }} />
}

function Loader({ done }) {
  return (
    <AnimatePresence>{!done && (
      <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-bg" exit={{ opacity: 0 }} transition={{ duration: .5 }}>
        <p className="font-mono text-lime caret">booting aayush.dev</p>
      </motion.div>)}
    </AnimatePresence>
  )
}

function Nav() {
  const [active, setActive] = useState('home')
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(n => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line/60 bg-bg/70 backdrop-blur-md">
      <motion.div className="absolute bottom-0 left-0 h-px w-full origin-left bg-lime" style={{ scaleX: scrollYProgress }} />
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 h-16">
        <a href="#home" className="font-mono font-bold tracking-widest text-lime">AAYUSH</a>
        <ul className="hidden md:flex gap-8 text-sm">
          {NAV.map(n => (
            <li key={n} className="relative">
              <a href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? 'text-white' : 'text-mute hover:text-white transition-colors'}>{n}</a>
              {active === n.toLowerCase() && <motion.span layoutId="ul" className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-lime" />}
            </li>))}
        </ul>
        <span className="hidden sm:flex items-center gap-2 font-mono text-xs text-mute">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" /><span className="relative h-2 w-2 rounded-full bg-lime" /></span>
          Currently building &amp; learning
        </span>
      </nav>
      <ul className="md:hidden flex justify-around border-t border-line/60 py-2 text-xs text-mute">
        {NAV.map(n => <li key={n}><a href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? 'text-lime' : ''}>{n}</a></li>)}
      </ul>
    </header>
  )
}

function Magnetic({ children, href, primary }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 18 }), sy = useSpring(y, { stiffness: 250, damping: 18 })
  const reduce = useReducedMotion()
  const move = e => { if (reduce) return; const b = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - b.left - b.width / 2) * .25); y.set((e.clientY - b.top - b.height / 2) * .25) }
  return (
    <motion.a href={href} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} style={{ x: sx, y: sy }}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${primary ? 'bg-lime text-black hover:bg-white' : 'border border-line text-white hover:border-lime hover:text-lime'}`}>
      {children}
    </motion.a>
  )
}

const LINES = ['$ whoami', '> aayush — bca student, aspiring developer', '$ npm run build -- --ideas', '> compiled with curiosity ✓', '$ python train.py --keep-learning', '> status: currently building & learning']
function Terminal() {
  const [text, setText] = useState('')
  const reduce = useReducedMotion()
  useEffect(() => {
    const full = LINES.join('\n')
    if (reduce) return setText(full)
    let i = 0
    const t = setInterval(() => { i++; setText(full.slice(0, i)); if (i >= full.length) clearInterval(t) }, 35)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <div className="rounded-xl border border-line bg-panel/90 shadow-2xl shadow-lime/5 overflow-hidden" aria-label="Animated terminal">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <i className="h-3 w-3 rounded-full bg-[#ff5f56]" /><i className="h-3 w-3 rounded-full bg-[#ffbd2e]" /><i className="h-3 w-3 rounded-full bg-lime" />
        <span className="ml-3 font-mono text-xs text-mute">~/aayush</span>
      </div>
      <pre className="caret min-h-[220px] whitespace-pre-wrap p-5 font-mono text-[13px] leading-6 text-lav">{text}</pre>
    </div>
  )
}

const TECH = ['</>', 'JS', 'Py', '{ }', 'Java']
function Hero() {
  const words = 'Hey, I’m Aayush Vengurlekar.'.split(' ')
  return (
    <section id="home" className="relative mx-auto max-w-6xl px-6 pt-36 pb-24 md:pt-44 min-h-screen">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.02]">
            {words.map((w, i) => <motion.span key={i} className="inline-block mr-4" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 + i * .12, duration: .7, ease: [.22, 1, .36, 1] }}>{i === words.length - 1 ? <span className="text-lime">{w}</span> : w}</motion.span>)}
          </h1>
          <motion.p className="mt-6 text-xl md:text-2xl text-white/90 font-medium max-w-xl" variants={fade} initial="hidden" animate="show" transition={{ delay: 1.3 }}>I build for the web, explore AI, and turn ideas into digital experiences.</motion.p>
          <motion.p className="mt-4 text-mute max-w-xl leading-relaxed" variants={fade} initial="hidden" animate="show" transition={{ delay: 1.45 }}>BCA student, aspiring software developer and technology enthusiast. Currently exploring frontend engineering, AI-powered applications and building things that solve real problems.</motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-4" variants={fade} initial="hidden" animate="show" transition={{ delay: 1.6 }}>
            <Magnetic href="#projects" primary>Explore My Work <ArrowUpRight size={16} /></Magnetic>
            <Magnetic href="#contact">Let’s Connect</Magnetic>
          </motion.div>
        </div>
        <motion.div className="relative" variants={fade} initial="hidden" animate="show" transition={{ delay: 1.1 }}>
          <Terminal />
          {TECH.map((t, i) => (
            <motion.span key={t} aria-hidden className="absolute hidden sm:grid h-11 w-11 place-items-center rounded-lg border border-line bg-panel font-mono text-xs text-lime"
              style={{ top: `${[-8, 12, 78, 92, -4][i]}%`, left: `${[-6, 96, -8, 80, 70][i]}%` }}
              animate={{ y: [0, -10, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}>{t}</motion.span>))}
        </motion.div>
      </div>
      <motion.a href="#about" aria-label="Scroll to About" className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-mute" animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
        <span className="h-9 w-5 rounded-full border border-mute grid place-items-start justify-center p-1"><span className="h-2 w-1 rounded bg-lime" /></span>
        <ChevronDown size={14} />
      </motion.a>
    </section>
  )
}

function About() {
  return (
    <Section id="about">
      <Heading k="about">A curious builder, still levelling up.</Heading>
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-3 space-y-5 text-lg text-mute leading-relaxed">
          <p>I’m a Bachelor of Computer Applications student who got hooked on turning ideas into things people can actually click on.</p>
          <p>I enjoy frontend development, building useful web apps, and exploring how AI-powered tools can change the way we write software. I’m not an expert — I’m learning in public, one project at a time.</p>
          <img src="/profile.jpg" alt="Portrait of Aayush Vengurlekar" width="224" height="224" loading="lazy" className="mt-6 h-56 w-56 rounded-2xl border border-line object-cover object-top ring-1 ring-lime/30" />
        </Reveal>
        <Reveal className="md:col-span-2" delay={.15}>
          <motion.div whileHover={{ y: -6 }} className="rounded-2xl border border-line bg-panel p-6">
            <p className="font-mono text-xs text-lime mb-4">Currently focused on</p>
            <ul className="space-y-3">{focus.map(f => <li key={f} className="flex gap-3 text-sm"><span className="text-lime font-mono">→</span>{f}</li>)}</ul>
          </motion.div>
        </Reveal>
      </div>
    </Section>
  )
}
function Education() {
  return (
    <Section id="education">
      <Heading k="education">Where I’ve studied.</Heading>
      <ol className="relative ml-3 border-l border-line space-y-10">
        {education.map(e => (
          <li key={e.degree} className="relative pl-8">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-lime" />
            <Reveal>
              <p className="font-mono text-xs text-lime">{e.meta}</p>
              <h3 className="mt-1 text-xl font-bold">{e.degree}</h3>
              <p className="mt-2 text-mute">{e.school}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
function TechCard({ name, i }) {
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 20 }), sry = useSpring(ry, { stiffness: 200, damping: 20 })
  const onMove = e => { const b = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - b.left) / b.width - .5) * 16); rx.set(-((e.clientY - b.top) / b.height - .5) * 16) }
  return (
    <motion.div onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0) }} style={{ rotateX: srx, rotateY: sry, transformPerspective: 600 }}
      animate={{ y: [0, -4, 0] }} transition={{ y: { duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' } }}
      className="rounded-xl border border-line bg-panel px-4 py-5 text-center hover:border-lime/60 transition-colors">
      <span className="block font-mono text-lg text-lime mb-1">{name.slice(0, 2)}</span>
      <span className="text-sm">{name}</span>
    </motion.div>
  )
}
function Stack() {
  let n = 0
  return (
    <Section id="stack">
      <Heading k="tech_stack">What I work with.</Heading>
      <div className="space-y-8">
        {stack.map(g => (
          <Reveal key={g.group}>
            <p className="font-mono text-xs text-mute mb-3 uppercase tracking-widest">{g.group}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{g.items.map(t => <TechCard key={t} name={t} i={n++} />)}</div>
          </Reveal>))}
      </div>
    </Section>
  )
}

function LinkBtn({ href, icon: Icon, children }) {
  return href
    ? <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs hover:border-lime hover:text-lime transition-colors"><Icon size={14} />{children}</a>
    : <span title="Link coming soon" className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line px-3 py-1.5 text-xs text-mute cursor-not-allowed"><Icon size={14} />{children} · soon</span>
}
function Projects() {
  return (
    <Section id="projects">
      <Heading k="featured_projects">Things I’ve been building.</Heading>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * .08}>
            <motion.article whileHover={{ y: -8 }} className="group h-full rounded-2xl border border-line bg-panel overflow-hidden hover:border-lime/50 transition-colors">
              <div className="aspect-video bg-bg grid place-items-center border-b border-line overflow-hidden">
                {p.image ? <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  : <div className="text-center"><Pixel className="w-14 mx-auto opacity-70" /><p className="mt-2 font-mono text-[11px] text-mute">screenshot_placeholder</p></div>}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2 min-h-6">
                  {p.tech.length ? p.tech.map(t => <span key={t} className="rounded-full bg-lav/10 px-2.5 py-1 font-mono text-[11px] text-lav">{t}</span>) : <span className="font-mono text-[11px] text-mute">tech: add later</span>}
                </div>
                <div className="mt-5 flex gap-3"><LinkBtn href={p.github} icon={Github}>GitHub</LinkBtn><LinkBtn href={p.demo} icon={ExternalLink}>Live Demo</LinkBtn></div>
              </div>
            </motion.article>
          </Reveal>))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience">
      <Heading k="experience">Where I’ve been learning.</Heading>
      <ol className="relative ml-3 border-l border-line space-y-10">
        {experience.map(e => (
          <Reveal key={e.role} className="pl-8 relative">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-lime" />
            <p className="font-mono text-xs text-lime">{e.dates}</p>
            <h3 className="mt-1 text-xl font-bold">{e.role} <span className="text-mute font-normal">· {e.org}</span></h3>
            <p className="mt-2 text-mute max-w-2xl">{e.desc}</p>
            {e.wins.length > 0 && <ul className="mt-3 space-y-1 text-sm">{e.wins.map(w => <li key={w}>→ {w}</li>)}</ul>}
            {e.tech.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{e.tech.map(t => <span key={t} className="rounded-full bg-lav/10 px-2.5 py-1 font-mono text-[11px] text-lav">{t}</span>)}</div>}
          </Reveal>))}
      </ol>
    </Section>
  )
}

function Exploring() {
  return (
    <Section id="exploring">
      <Heading k="currently_exploring">Currently exploring.</Heading>
      <Reveal>
        <div className="rounded-xl border border-line bg-panel p-6 font-mono text-sm grid gap-8 md:grid-cols-[1fr_auto] items-center">
          <div className="space-y-3">
            <p className="text-mute">$ ps --learning</p>
            {exploring.map(([id, label]) => (
              <p key={id} className="flex items-center gap-3"><span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-lime opacity-60" /><span className="h-2 w-2 rounded-full bg-lime" /></span><span className="text-lav">{id}</span><span className="text-white/80">— {label}</span></p>))}
          </div>
          <Pixel className="w-32 mx-auto" />
        </div>
      </Reveal>
    </Section>
  )
}

function Contact() {
  const items = [
    { label: 'LinkedIn', icon: Linkedin, href: profile.linkedin },
    { label: 'GitHub', icon: Github, href: profile.github },
    { label: 'Email', icon: Mail, href: profile.email && `mailto:${profile.email}` },
  ]
  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-panel px-6 py-16 md:px-16 text-center">
        <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-lime/10 blur-3xl" />
        <Reveal>
          <Pixel className="w-20 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Have an idea? Let’s build something.</h2>
          <p className="mt-5 text-mute max-w-xl mx-auto">I’m always interested in connecting with people, exploring opportunities and building interesting things.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {items.map(({ label, icon: Icon, href }) => href
              ? <motion.a key={label} whileHover={{ y: -4, scale: 1.05 }} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-lime hover:text-lime transition-colors"><Icon size={16} />{label}</motion.a>
              : <span key={label} title="Add this link in src/data.js" className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-5 py-3 text-sm text-mute cursor-not-allowed"><Icon size={16} />{label} · add link</span>)}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center font-mono text-xs text-mute">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p className="mt-2 inline-flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity"><Coffee size={12} />404 – Coffee not found</p>
    </footer>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 900); return () => clearTimeout(t) }, [])
  return (
    <>
      <Loader done={ready} />
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero /><About /><Education /><Stack /><Projects /><Experience /><Contact />
      </main>
      <Footer />
    </>
  )
}

