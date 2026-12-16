'use client'

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const tools = ['TypeScript', 'React', 'Next.js', 'Python', 'SQL', 'LLMs', 'Node.js', 'Git', 'Tailwind', 'APIs']
const scenes = [
  { number: '01', title: 'Local LLM Lab', text: 'Fine-tuning and evaluating small language models with practical developer workflows in mind.', meta: 'ROLE / AI + PYTHON', image: '/llm-finetuning.png' },
  { number: '02', title: 'Portfolio system', text: 'A responsive personal site built to make my work, process, and experiments easy to explore.', meta: 'ROLE / DESIGN + FRONTEND', image: '/portfolio-preview.png' },
  { number: '03', title: 'Next collaboration', text: 'Have a product, automation, or technical problem worth solving? Let’s build the first version.', meta: 'ROLE / AVAILABLE NOW', image: '/portfolio-preview.png' },
]

function LenisProvider() {
  useEffect(() => {
    let lenis: { raf: (time: number) => void; destroy: () => void } | undefined
    let frame = 0
    import('lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({ autoRaf: false })
      const raf = (time: number) => { lenis?.raf(time); frame = requestAnimationFrame(raf) }
      frame = requestAnimationFrame(raf)
    })
    return () => { cancelAnimationFrame(frame); lenis?.destroy() }
  }, [])
  return null
}

function SideNav() {
  const [open, setOpen] = useState(false)
  return <>
    <header className="side-nav"><a className="mark" href="#top">MEA<span>.</span>H</a><span className="side-rule" /><span className="side-location">EHTHISHAM / 2026</span><button className={`menu-trigger ${open ? 'open' : ''}`} onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation"><i /><i /></button></header>
    <nav className={`drawer ${open ? 'open' : ''}`}><span>MEA.H / PERSONAL PORTFOLIO</span><a href="#story" onClick={() => setOpen(false)}>01 / ABOUT</a><a href="#work" onClick={() => setOpen(false)}>02 / WORK</a><a href="#contact" onClick={() => setOpen(false)}>03 / CONTACT</a></nav>
  </>
}

function Intro() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -150])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [-7, 10])
  return <section ref={ref} className="intro" id="top"><div className="intro-laptop" aria-hidden="true" /><div className="intro-grid" /><motion.div className="intro-title" style={{ y: titleY }}><p className="micro">HELLO, I’M EHTHISHAM / SOFTWARE DEVELOPER</p><h1>BUILD<br /><em>WITH</em><br />PURPOSE.</h1><p className="intro-line">I’m Ehthisham — I design and build useful digital products, developer tools, and AI experiments.</p><div className="intro-status"><span /> AVAILABLE FOR SELECTED PROJECTS</div></motion.div><motion.div className="intro-portrait" style={{ y: portraitY, rotate: portraitRotate }}><div className="portrait-copy">YOUR PHOTO<br />GOES HERE</div><strong>EA<span>.</span></strong><small>PORTRAIT / EHTHISHAM</small></motion.div><div className="intro-bottom"><span>01 — 05 / INTRO</span><span>SCROLL TO EXPLORE ↓</span></div><div className="vertical-word">EHTHISHAM / DEVELOPER / EHTHISHAM /</div></section>
}

function Story() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])
  return <section ref={ref} className="story" id="story"><div className="story-index">02 / ABOUT EHTHISHAM</div><motion.div className="story-line" style={{ scaleY: lineScale }} /><div className="story-statement"><p className="micro">A LITTLE ABOUT ME</p><h2>Curious mind.<br /><span>→</span> practical<br /><em>builder.</em></h2><p className="story-note">I’m a software developer focused on frontend experiences, backend systems, and applied AI. I like taking a vague idea, asking better questions, and shipping something people can actually use.</p></div><div className="story-notes"><span>BASED IN INDIA</span><span>OPEN TO REMOTE WORK</span><span>ALWAYS LEARNING</span></div></section>
}

function Process() {
  return <section className="process"><div className="process-header"><p className="micro">WHAT I DO</p><h2>From idea<br /><em>to launch.</em></h2></div><div className="process-steps"><article><span>01</span><h3>Frontend</h3><p>Responsive interfaces with thoughtful motion and clear interaction.</p></article><article><span>02</span><h3>Full-stack</h3><p>Reliable APIs, data flows, and product foundations that scale.</p></article><article><span>03</span><h3>AI systems</h3><p>Useful automations and model-powered tools without the hype.</p></article></div><div className="process-footer">AVAILABLE FOR FREELANCE, INTERNSHIP, AND COLLABORATION OPPORTUNITIES.</div></section>
}

function Work() {
  return <section className="work" id="work"><div className="work-top"><p className="micro">03 / SELECTED WORK</p><h2>Things<br />I’ve <em>built.</em></h2></div><div className="project-stack">{scenes.map((project, index) => <motion.a key={project.number} href="https://github.com/Md-Ehthisham" target="_blank" rel="noreferrer" className="project-scene" initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .8, delay: index * .08 }}><div className="project-number">{project.number}</div><div className="project-copy"><p className="micro">{project.meta}</p><h3>{project.title}</h3><p>{project.text}</p><span className="project-link">VIEW PROJECT ↗</span></div><div className="project-visual"><img src={project.image} alt="" /><div className="visual-sticker">{index === 0 ? 'MODEL / 02' : index === 1 ? 'WEB / 01' : 'OPEN / 00'}</div></div></motion.a>)}</div></section>
}

function Toolkit() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-12, 20])
  return <section ref={ref} className="toolkit"><div className="toolkit-copy"><p className="micro">04 / MY TOOLKIT</p><h2>What I<br />work <em>with.</em></h2><p>TypeScript, React, Next.js, Python, SQL, Node.js, and AI tooling. The tools matter, but the real skill is knowing what not to build.</p></div><motion.div className="tool-wheel" style={{ rotate }}>{tools.map((tool, index) => <span key={tool} style={{ '--i': index } as React.CSSProperties}>{tool}</span>)}<b>MY<br />CURRENT<br />STACK</b></motion.div></section>
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return <div className="magazine"><LenisProvider /><SideNav /><motion.div className="page-progress" style={{ scaleX: progress }} /><main><Intro /><Story /><Process /><Work /><Toolkit /><footer className="magazine-footer" id="contact"><div className="footer-orbit" /><p className="micro">05 / LET’S WORK TOGETHER</p><h2>Have a hard<br /><em>problem?</em></h2><p>Good. I’m Ehthisham. Send it over.</p><a className="footer-email" href="mailto:mdehthisham4u@gmail.com">MDEHTHISHAM4U@GMAIL.COM <span>↗</span></a><div className="footer-links"><a href="https://github.com/Md-Ehthisham" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/mohammed-ehthishamul-haq-a-6101243a6" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="/Ehthisham_Resume.pdf">RESUME ↗</a><span>© 2026 MEA.H / EHTHISHAM</span></div></footer></main></div>
}
