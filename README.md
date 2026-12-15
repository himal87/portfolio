
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Himal — Creative Portfolio</title>
<meta name="description" content="The personal portfolio of Himal. Creative work, digital projects and experiments.">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap" rel="stylesheet">

<style>
:root {
  --background: #f5f4f0;
  --ink: #20221f;
  --muted: #777971;
  --line: #deddd6;
  --accent: #a04c35;
  --white: #ffffff;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 85px;
}

body {
  background: var(--background);
  color: var(--ink);
  font-family: 'DM Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
}

.container {
  width: min(1180px, 88%);
  margin: auto;
}

/* HEADER */

header {
  height: 82px;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(245,244,240,.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -1px;
}

.brand span {
  color: var(--accent);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 35px;
  list-style: none;
}

.nav-links a {
  font-size: 12px;
  color: var(--muted);
  transition: color .2s;
}

.nav-links a:hover {
  color: var(--accent);
}

.nav-cta {
  border-bottom: 1px solid var(--ink);
  padding-bottom: 5px;
  font-size: 12px;
  font-weight: 600;
}

.menu {
  display: none;
  border: 0;
  background: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--ink);
}

/* HERO */

.hero {
  min-height: 690px;
  display: flex;
  align-items: center;
  padding: 90px 0 100px;
}

.hero-layout {
  display: grid;
  grid-template-columns: 1.15fr .85fr;
  align-items: center;
  gap: 75px;
}

.kicker {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 28px;
}

.hero h1 {
  font-family: 'Playfair Display', serif;
  font-weight: 500;
  font-size: clamp(55px, 7vw, 92px);
  line-height: 1.05;
  letter-spacing: -3px;
}

.hero h1 em {
  color: var(--accent);
  font-weight: 500;
}

.hero-description {
  margin-top: 30px;
  color: var(--muted);
  font-size: 14px;
  line-height: 2;
  max-width: 440px;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-top: 38px;
}

.primary-link {
  display: inline-block;
  background: var(--ink);
  color: white;
  padding: 15px 23px;
  font-size: 12px;
  transition: .25s;
}

.primary-link:hover {
  background: var(--accent);
}

.secondary-link {
  font-size: 12px;
  border-bottom: 1px solid var(--ink);
  padding-bottom: 5px;
}

.hero-image {
  position: relative;
  max-width: 410px;
  margin-left: auto;
}

.hero-image img {
  width: 100%;
  height: 490px;
  object-fit: cover;
  filter: saturate(.75);
}

.image-note {
  position: absolute;
  bottom: -18px;
  left: -35px;
  background: var(--background);
  padding: 15px 20px;
  font-size: 11px;
  color: var(--muted);
  border: 1px solid var(--line);
}

/* SECTION COMMON */

section {
  padding: 105px 0;
  border-top: 1px solid var(--line);
}

.section-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 55px;
  gap: 25px;
}

.section-number {
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--accent);
  font-weight: 700;
  margin-bottom: 15px;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(36px, 5vw, 55px);
  font-weight: 500;
  letter-spacing: -1.5px;
}

.section-description {
  font-size: 12px;
  color: var(--muted);
  line-height: 1.9;
  max-width: 310px;
}

/* ABOUT */

.about-layout {
  display: grid;
  grid-template-columns: .8fr 1.2fr;
  gap: 100px;
}

.about-label {
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  line-height: 1.5;
  max-width: 320px;
}

.about-label em {
  color: var(--accent);
}

.about-copy p {
  font-size: 13px;
  line-height: 2.1;
  color: var(--muted);
  margin-bottom: 20px;
}

.about-facts {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 20px;
  border-top: 1px solid var(--line);
  margin-top: 35px;
  padding-top: 25px;
}

.fact strong {
  display: block;
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  font-weight: 500;
}

.fact span {
  display: block;
  font-size: 10px;
  color: var(--muted);
  margin-top: 7px;
}

/* WORK */

.work-list {
  border-top: 1px solid var(--line);
}

.work-item {
  display: grid;
  grid-template-columns: 55px 1fr 180px 25px;
  align-items: center;
  gap: 20px;
  padding: 30px 10px;
  border-bottom: 1px solid var(--line);
  transition: background .25s, padding .25s;
}

.work-item:hover {
  background: #eeece6;
  padding-left: 20px;
  padding-right: 20px;
}

.work-index {
  color: var(--accent);
  font-size: 11px;
}

.work-name {
  font-family: 'Playfair Display', serif;
  font-size: 25px;
}

.work-type {
  color: var(--muted);
  font-size: 11px;
}

.work-arrow {
  font-size: 20px;
  transition: transform .2s;
}

.work-item:hover .work-arrow {
  transform: translate(4px,-4px);
}

/* FEATURED PROJECTS */

.featured-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 55px 30px;
}

.project:nth-child(even) {
  margin-top: 80px;
}

.project-photo {
  overflow: hidden;
  background: #e4e0d7;
}

.project-photo img {
  width: 100%;
  height: 350px;
  object-fit: cover;
  transition: transform .6s;
}

.project:hover .project-photo img {
  transform: scale(1.035);
}

.project-details {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  padding-top: 20px;
}

.project-details h3 {
  font-family: 'Playfair Display', serif;
  font-size: 23px;
  font-weight: 500;
}

.project-details p {
  font-size: 11px;
  color: var(--muted);
  margin-top: 8px;
}

.project-year {
  font-size: 10px;
  color: var(--muted);
  white-space: nowrap;
}

/* SKILLS */

.skills-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 90px;
}

.skills-intro {
  font-family: 'Playfair Display', serif;
  font-size: 31px;
  line-height: 1.5;
  max-width: 410px;
}

.skills-intro em {
  color: var(--accent);
}

.skill-list {
  border-top: 1px solid var(--line);
}

.skill {
  display: flex;
  justify-content: space-between;
  padding: 17px 0;
  border-bottom: 1px solid var(--line);
  font-size: 13px;
}

.skill span:last-child {
  color: var(--muted);
  font-size: 11px;
}

/* CONTACT */

.contact-section {
  background: #eae8e1;
}

.contact-layout {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
}

.contact-heading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(45px, 7vw, 80px);
  font-weight: 500;
  line-height: 1.1;
}

.contact-heading em {
  color: var(--accent);
}

.contact-right {
  max-width: 290px;
}

.contact-right p {
  font-size: 12px;
  color: var(--muted);
  line-height: 1.9;
  margin-bottom: 25px;
}

.contact-email {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  border-bottom: 1px solid var(--accent);
  padding-bottom: 7px;
}

/* FOOTER */

footer {
  padding: 35px 0;
  background: var(--background);
}

.footer-layout {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.footer-layout p,
.footer-layout a {
  font-size: 10px;
  color: var(--muted);
}

.footer-socials {
  display: flex;
  gap: 22px;
}

/* ANIMATIONS */

.fade-up {
  opacity: 0;
  transform: translateY(22px);
  animation: appear .9s ease forwards;
}

.delay-1 { animation-delay: .15s; }
.delay-2 { animation-delay: .3s; }
.delay-3 { animation-delay: .45s; }

@keyframes appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.reveal {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity .7s, transform .7s;
}

.reveal.show {
  opacity: 1;
  transform: translateY(0);
}

/* RESPONSIVE */

@media(max-width: 850px) {
  .hero-layout {
    grid-template-columns: 1fr 1fr;
    gap: 35px;
  }

  .hero-image img {
    height: 390px;
  }

  .about-layout,
  .skills-layout {
    gap: 45px;
  }

  .work-item {
    grid-template-columns: 35px 1fr 130px 20px;
  }
}

@media(max-width: 650px) {
  header {
    height: 70px;
  }

  .menu {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    padding: 25px 6%;
    flex-direction: column;
    align-items: flex-start;
    background: var(--background);
    border-bottom: 1px solid var(--line);
  }

  .nav-links.open {
    display: flex;
  }

  .nav-cta {
    display: none;
  }

  .hero {
    padding: 80px 0;
    min-height: auto;
  }

  .hero-layout {
    grid-template-columns: 1fr;
    gap: 55px;
  }

  .hero h1 {
    font-size: 62px;
  }

  .hero-image {
    margin: auto;
    width: 85%;
  }

  .hero-image img {
    height: 430px;
  }

  section {
    padding: 75px 0;
  }

  .section-top {
    flex-direction: column;
    align-items: flex-start;
  }

  .about-layout,
  .skills-layout {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .about-facts {
    gap: 10px;
  }

  .work-item {
    grid-template-columns: 30px 1fr 20px;
    gap: 12px;
  }

  .work-type {
    display: none;
  }

  .work-name {
    font-size: 20px;
  }

  .featured-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .project:nth-child(even) {
    margin-top: 0;
  }

  .project-photo img {
    height: 270px;
  }

  .contact-layout {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-layout {
    flex-direction: column;
    text-align: center;
  }
}

@media(prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
</head>

<body>

<!-- HEADER -->
<header>
  <nav class="container nav">
    <a href="#home" class="brand">himal<span>.</span></a>

    <ul class="nav-links" id="navLinks">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#work">What I do</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>

    <a class="nav-cta" href="#contact">Get in touch ↗</a>

    <button class="menu" id="menuBtn"
      aria-label="Open navigation"
      aria-expanded="false">☰</button>
  </nav>
</header>

<main>

<!-- HERO -->
<section class="hero" id="home" style="border:0">
  <div class="container hero-layout">

    <div>
      <div class="kicker fade-up">Independent creative portfolio</div>

      <h1 class="fade-up delay-1">
        Making ideas<br>
        <em>mean something.</em>
      </h1>

      <p class="hero-description fade-up delay-2">
        I'm Himal. I explore the intersection of creativity,
        digital experiences and visual storytelling.
        This is a collection of things I've made, ideas
        I've explored and work that matters to me.
      </p>

      <div class="hero-actions fade-up delay-3">
        <a href="#projects" class="primary-link">Explore my work ↗</a>
        <a href="#about" class="secondary-link">A little about me</a>
      </div>
    </div>

    <div class="hero-image fade-up delay-2">
      <img
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
        alt="Creative workspace">
      <div class="image-note">
        Curious by nature. Creative by choice.
      </div>
    </div>

  </div>
</section>

<!-- ABOUT -->
<section id="about">
  <div class="container">

    <div class="section-top reveal">
      <div>
        <div class="section-number">01 — A LITTLE INTRODUCTION</div>
        <h2 class="section-title">Who I am.</h2>
      </div>
      <p class="section-description">
        A person interested in making things,
        understanding how they work and finding
        better ways to bring ideas to life.
      </p>
    </div>

    <div class="about-layout reveal">

      <div class="about-label">
        I believe good work begins with <em>curiosity.</em>
      </div>

      <div class="about-copy">
        <p>
          I'm Himal, an independent creative with an
          interest in digital media, design, technology
          and storytelling.
        </p>

        <p>
          I enjoy working on ideas from the beginning:
          understanding the concept, exploring possibilities,
          experimenting with different approaches and
          shaping the final result.
        </p>

        <p>
          This portfolio is a growing record of that process.
          Some projects are finished, some are experiments,
          and others represent things I'm still learning.
        </p>

        <div class="about-facts">
          <div class="fact">
            <strong>01</strong>
            <span>Curiosity first</span>
          </div>
          <div class="fact">
            <strong>02</strong>
            <span>Always learning</span>
          </div>
          <div class="fact">
            <strong>03</strong>
            <span>Make it meaningful</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- WHAT I DO -->
<section id="work">
  <div class="container">

    <div class="section-top reveal">
      <div>
        <div class="section-number">02 — AREAS OF INTEREST</div>
        <h2 class="section-title">What I do.</h2>
      </div>
      <p class="section-description">
        Different disciplines, one common goal:
        creating work that communicates clearly.
      </p>
    </div>

    <div class="work-list reveal">

      <div class="work-item">
        <span class="work-index">01</span>
        <h3 class="work-name">Visual Storytelling</h3>
        <span class="work-type">Film & Documentary</span>
        <span class="work-arrow">↗</span>
      </div>

      <div class="work-item">
        <span class="work-index">02</span>
        <h3 class="work-name">Video & Motion Design</h3>
        <span class="work-type">Editing & Animation</span>
        <span class="work-arrow">↗</span>
      </div>

      <div class="work-item">
        <span class="work-index">03</span>
        <h3 class="work-name">Web & Digital Design</h3>
        <span class="work-type">Web Experiences</span>
        <span class="work-arrow">↗</span>
      </div>

      <div class="work-item">
        <span class="work-index">04</span>
        <h3 class="work-name">Creative Experiments</h3>
        <span class="work-type">Ideas & Exploration</span>
        <span class="work-arrow">↗</span>
      </div>

    </div>
  </div>
</section>

<!-- PROJECTS -->
<section id="projects">
  <div class="container">

    <div class="section-top reveal">
      <div>
        <div class="section-number">03 — SELECTED WORK</div>
        <h2 class="section-title">Things I've made.</h2>
      </div>
      <p class="section-description">
        A selection of projects and creative experiments.
        More work will find its way here.
      </p>
    </div>

    <div class="featured-grid">

      <article class="project reveal">
        <div class="project-photo">
          <img
            src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1000"
            alt="Film production">
        </div>
        <div class="project-details">
          <div>
            <h3>Stories in Motion</h3>
            <p>Film · Editing · Storytelling</p>
          </div>
          <span class="project-year">2026</span>
        </div>
      </article>

      <article class="project reveal">
        <div class="project-photo">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000"
            alt="Web project">
        </div>
        <div class="project-details">
          <div>
            <h3>Digital Spaces</h3>
            <p>Web Design · Development</p>
          </div>
          <span class="project-year">2026</span>
        </div>
      </article>

      <article class="project reveal">
        <div class="project-photo">
          <img
            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000"
            alt="Creative workspace">
        </div>
        <div class="project-details">
          <div>
            <h3>Creative Exploration</h3>
            <p>Research · Concepts · Design</p>
          </div>
          <span class="project-year">2025</span>
        </div>
      </article>

      <article class="project reveal">
        <div class="project-photo">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
            alt="Landscape photography">
        </div>
        <div class="project-details">
          <div>
            <h3>Beyond the Frame</h3>
            <p>Visuals · Photography · Ideas</p>
          </div>
          <span class="project-year">2025</span>
        </div>
      </article>

    </div>
  </div>
</section>

<!-- SKILLS -->
<section id="skills">
  <div class="container">

    <div class="section-top reveal">
      <div>
        <div class="section-number">04 — MY TOOLKIT</div>
        <h2 class="section-title">Tools & interests.</h2>
      </div>
    </div>

    <div class="skills-layout reveal">

      <div class="skills-intro">
        The tools may change. The intention behind the work <em>doesn't.</em>
      </div>

      <div class="skill-list">
        <div class="skill">
          <span>Video Editing</span>
          <span>Post-production</span>
        </div>
        <div class="skill">
          <span>Motion Graphics</span>
          <span>Animation</span>
        </div>
        <div class="skill">
          <span>Web Development</span>
          <span>HTML / CSS / JS</span>
        </div>
        <div class="skill">
          <span>Visual Design</span>
          <span>Digital Media</span>
        </div>
        <div class="skill">
          <span>Creative Research</span>
          <span>Experimentation</span>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- CONTACT -->
<section class="contact-section" id="contact">
  <div class="container contact-layout reveal">

    <h2 class="contact-heading">
      Have something<br>
      in <em>mind?</em>
    </h2>

    <div class="contact-right">
      <p>
        I'm interested in thoughtful ideas,
        creative collaborations and conversations
        about making something worthwhile.
      </p>

      <a class="contact-email"
         href="mailto:your-email@example.com">
         Get in touch ↗
      </a>
    </div>

  </div>
</section>

</main>

<!-- FOOTER -->
<footer>
  <div class="container footer-layout">

    <a href="#home" class="brand">himal<span>.</span></a>

    <p>© <span id="year"></span> Himal. Made with intention.</p>

    <div class="footer-socials">
      <a href="https://github.com/" target="_blank" rel="noopener">GitHub ↗</a>
      <a href="https://instagram.com/" target="_blank" rel="noopener">Instagram ↗</a>
    </div>

  </div>
</footer>

<script>
const menu = document.getElementById('menuBtn');
const nav = document.getElementById('navLinks');

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.textContent = open ? '×' : '☰';
  menu.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.textContent = '☰';
    menu.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent =
  new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});
</script>

</body>
</html>

