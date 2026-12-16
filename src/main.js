import './style.css'
import { animate, createTimeline, stagger } from 'animejs'

document.querySelector('#app').innerHTML = `
  <div class="site-shell">
    <header class="site-nav">
      <a class="wordmark" href="#top">MEH<span>/</span>A</a>
      <div class="nav-status"><i></i><span>AVAILABLE FOR THE NEXT BUILD</span></div>
      <a class="nav-contact" href="#contact">LET'S TALK <b>↗</b></a>
    </header>

    <div class="scroll-rail" aria-hidden="true"><span></span></div>
    <div class="scroll-count" aria-hidden="true"><b>01</b><small>/ 06</small></div>

    <main id="top">
      <section class="scene scene-hero" data-scene="01">
        <div class="hero-noise"></div>
        <div class="hero-orbit orbit-large"></div><div class="hero-orbit orbit-small"></div>
        <div class="hero-copy">
          <p class="eyebrow reveal">SOFTWARE DEVELOPER / CHENNAI, INDIA</p>
          <h1 class="hero-title reveal-letters">I make<br><em>useful</em><br>things move.</h1>
          <p class="hero-intro reveal">I’m Mohammed Ehthishamul Haq — a software developer focused on turning messy ideas into calm, capable digital products.</p>
        </div>
        <div class="hero-figure reveal"><div class="figure-ring"></div><div class="figure-placeholder"><span>PHOTO<br>COMING SOON</span><strong>M<span>.</span></strong></div><small>IDENTITY / 01</small></div>
        <a class="scroll-cue reveal" href="#approach"><span>SCROLL TO EXPLORE</span><b>↓</b></a>
        <div class="hero-index">01 — 06</div>
      </section>

      <section class="scene statement-scene" id="approach" data-scene="02">
        <div class="scene-top"><span>02</span><span>THE APPROACH</span><span>01 / 03</span></div>
        <div class="statement-wrap"><p class="eyebrow">THE WORK STARTS BEFORE THE CODE</p><h2 class="statement-title reveal-letters">Good software<br>is <em>quietly obvious.</em></h2><p class="statement-note reveal">I care about the moment a product clicks: when the interface gets out of the way and the user can get on with the thing that matters.</p></div>
        <div class="margin-word">THINK<br>FIRST</div><div class="cursor-cross cross-one"></div><div class="cursor-cross cross-two"></div>
      </section>

      <section class="scene method-scene" data-scene="03">
        <div class="scene-top"><span>03</span><span>THE METHOD</span><span>02 / 03</span></div>
        <div class="method-stamp">A FIELD GUIDE<br>TO BUILDING</div>
        <div class="method-flow">
          <div class="method-line"></div>
          <article class="method-step"><span class="step-no">01</span><h3>Find the<br><em>real</em> problem.</h3><p>Listen, reduce, define.</p></article>
          <article class="method-step"><span class="step-no">02</span><h3>Give it a<br><em>clear</em> shape.</h3><p>Structure, hierarchy, feedback.</p></article>
          <article class="method-step"><span class="step-no">03</span><h3>Make it<br><em>hold up.</em></h3><p>Test, refine, ship.</p></article>
        </div>
        <div class="method-meter"><span></span></div>
      </section>

      <section class="scene work-scene" id="work" data-scene="04">
        <div class="scene-top"><span>04</span><span>SELECTED WORK</span><span>03 / 03</span></div>
        <div class="work-heading"><p class="eyebrow">THINGS I’M MAKING REAL</p><h2 class="reveal-letters">From model<br>to <em>moment.</em></h2></div>
        <div class="project-list">
          <a class="project-row" href="https://github.com/Md-Ehthisham" target="_blank" rel="noreferrer"><span class="project-number">01</span><span class="project-name">LOCAL LLM LAB</span><span class="project-type">AI / PYTHON / RESEARCH</span><span class="project-arrow">↗</span><span class="project-image"><img src="/llm-finetuning.png" alt="Local LLM fine-tuning interface"></span></a>
          <a class="project-row" href="/projects/mood-palette/" target="_blank" rel="noreferrer"><span class="project-number">02</span><span class="project-name">MOOD PALETTE</span><span class="project-type">WEB / INTERACTION / COLOR</span><span class="project-arrow">↗</span><span class="project-image project-image-alt"><span>MOOD<br>IN<br>MOTION</span></span></a>
          <a class="project-row" href="https://github.com/Md-Ehthisham" target="_blank" rel="noreferrer"><span class="project-number">03</span><span class="project-name">NEXT ITERATION</span><span class="project-type">OPEN / EXPERIMENTAL</span><span class="project-arrow">↗</span><span class="project-image project-image-blue"><span>BUILD<br>THE<br>UNKNOWN</span></span></a>
        </div>
        <p class="work-foot">The list will keep changing. That’s the point.</p>
      </section>

      <section class="scene stack-scene" data-scene="05">
        <div class="scene-top"><span>05</span><span>THE TOOLKIT</span><span>BUILT TO ADAPT</span></div>
        <div class="stack-intro"><p class="eyebrow">CURRENTLY IN THE LOOP</p><h2 class="reveal-letters">A flexible<br><em>stack.</em></h2></div>
        <div class="stack-wheel"><span class="wheel-center">MAKE<br>IT<br>USEFUL</span><span class="wheel-item item-one">JAVASCRIPT</span><span class="wheel-item item-two">PYTHON</span><span class="wheel-item item-three">REACT</span><span class="wheel-item item-four">SQL</span><span class="wheel-item item-five">AI / ML</span><span class="wheel-item item-six">GIT</span></div>
        <div class="stack-caption">Tools are not the identity.<br>They are the leverage.</div>
      </section>

      <section class="scene contact-scene" id="contact" data-scene="06">
        <div class="contact-rays"></div><p class="eyebrow">06 / THE NEXT BUILD</p><h2 class="contact-title reveal-letters">Have a hard<br>problem? <em>Good.</em></h2><p class="contact-note reveal">Let’s make something clear, useful, and a little more alive.</p><div class="contact-actions reveal"><a href="mailto:mdehthisham4u@gmail.com">EMAIL ME <b>↗</b></a><a href="https://www.linkedin.com/in/mohammed-ehthishamul-haq-a-6101243a6" target="_blank" rel="noreferrer">LINKEDIN <b>↗</b></a><a href="/Ehthisham_Resume.pdf">RESUME <b>↗</b></a></div><div class="contact-marquee"><span>LET’S BUILD SOMETHING USEFUL — </span><span>LET’S BUILD SOMETHING USEFUL — </span></div>
      </section>
    </main>
    <footer class="site-footer"><span>© 2026 MEH/A</span><span>SOFTWARE DEVELOPER</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>
`

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const scenes = [...document.querySelectorAll('.scene')]
const count = document.querySelector('.scroll-count b')

const splitLetters = (element) => {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  nodes.forEach((node) => {
    if (!node.nodeValue.trim()) return
    const fragment = document.createDocumentFragment()
    ;[...node.nodeValue].forEach((letter) => {
      const span = document.createElement('span')
      span.className = 'letter'
      span.textContent = letter === ' ' ? '\u00a0' : letter
      fragment.appendChild(span)
    })
    node.parentNode.replaceChild(fragment, node)
  })
}

document.querySelectorAll('.reveal-letters').forEach(splitLetters)

const updateScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  document.documentElement.style.setProperty('--scroll-progress', `${max ? (window.scrollY / max) * 100 : 0}%`)
}
window.addEventListener('scroll', updateScroll, { passive: true })
updateScroll()

if (!reduceMotion) {
  createTimeline({ defaults: { ease: 'out(4)' } })
    .add('.site-nav', { opacity: [0, 1], y: [-20, 0], duration: 650 })
    .add('.scene-hero .eyebrow', { opacity: [0, 1], x: [-25, 0], duration: 500 }, '-=350')
    .add('.hero-title', { opacity: [0, 1], y: [40, 0], duration: 900 }, '-=250')
    .add('.hero-title .letter', { opacity: [0, 1], y: [90, 0], rotateX: [-80, 0], delay: stagger(24), duration: 700 }, '-=730')
    .add('.hero-intro', { opacity: [0, 1], y: [22, 0], duration: 650 }, '-=460')
    .add('.hero-figure', { opacity: [0, 1], y: [22, 0], duration: 650 }, '-=520')
    .add('.scroll-cue', { opacity: [0, 1], y: [22, 0], duration: 650 }, '-=520')

  const play = (targets, params) => { if (targets.length) animate(targets, params) }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return
    const scene = entry.target
    scene.classList.add('is-active')
    count.textContent = scene.dataset.scene
    play(scene.querySelectorAll('.reveal'), { opacity: [0, 1], y: [28, 0], duration: 700, delay: stagger(90), ease: 'out(4)' })
    play(scene.querySelectorAll('.reveal-letters .letter'), { opacity: [0, 1], y: [70, 0], rotateX: [-75, 0], duration: 650, delay: stagger(18), ease: 'out(4)' })
    play(scene.querySelectorAll('.method-step, .project-row, .wheel-item'), { opacity: [0, 1], y: [35, 0], duration: 700, delay: stagger(110), ease: 'out(4)' })
    observer.unobserve(scene)
  }), { threshold: .35 })
  scenes.slice(1).forEach((scene) => observer.observe(scene))

  let pointerFrame = false
  window.addEventListener('pointermove', (event) => {
    if (pointerFrame) return
    pointerFrame = true
    requestAnimationFrame(() => {
      const x = (event.clientX / window.innerWidth - .5) * 2
      const y = (event.clientY / window.innerHeight - .5) * 2
      document.documentElement.style.setProperty('--pointer-x', `${x * 12}px`)
      document.documentElement.style.setProperty('--pointer-y', `${y * 12}px`)
      pointerFrame = false
    })
  }, { passive: true })
} else {
  scenes.forEach((scene) => scene.classList.add('is-active'))
  document.querySelectorAll('.letter').forEach((letter) => { letter.style.opacity = '1' })
}
