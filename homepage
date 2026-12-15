
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Personal portfolio website">
<title>Alex Morgan | Creative Portfolio</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">

<style>
:root {
  --bg: #090b10;
  --surface: #11141d;
  --surface2: #171b26;
  --text: #f4f5f9;
  --muted: #9299a9;
  --accent: #a78bfa;
  --accent2: #6d5dfc;
  --border: rgba(255,255,255,.09);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  overflow-x: hidden;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  font: inherit;
}

.container {
  width: min(1160px, 90%);
  margin: auto;
}

/* BACKGROUND EFFECTS */

.background-glow {
  position: fixed;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: #754bff;
  filter: blur(180px);
  opacity: .13;
  pointer-events: none;
  z-index: -1;
  top: -200px;
  left: -200px;
}

.background-glow.two {
  top: 55%;
  left: 80%;
  background: #237ee8;
}

/* NAVIGATION */

header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(9,11,16,.78);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--border);
}

nav {
  height: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 25px;
  font-weight: 700;
  letter-spacing: -1px;
}

.logo span {
  color: var(--accent);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 35px;
  list-style: none;
}

.nav-links a {
  font-size: 13px;
  color: var(--muted);
  transition: .3s;
}

.nav-links a:hover,
.nav-links a.active {
  color: white;
}

.nav-contact {
  padding: 12px 20px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 13px;
  transition: .3s;
}

.nav-contact:hover {
  background: var(--accent);
  color: #090b10;
}

.menu-btn {
  display: none;
  border: 0;
  background: transparent;
  color: white;
  font-size: 25px;
  cursor: pointer;
}

/* HERO */

.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 130px 0 80px;
  position: relative;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.2fr .8fr;
  align-items: center;
  gap: 65px;
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: 1px solid var(--border);
  padding: 9px 14px;
  border-radius: 30px;
  color: #c4c7d1;
  font-size: 12px;
  margin-bottom: 30px;
  background: rgba(255,255,255,.025);
}

.status-dot {
  width: 7px;
  height: 7px;
  background: #55d99b;
  border-radius: 50%;
  box-shadow: 0 0 12px #55d99b;
}

.hero h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(48px, 7vw, 84px);
  line-height: 1.06;
  letter-spacing: -5px;
  font-weight: 700;
  margin-bottom: 25px;
}

.gradient-text {
  background: linear-gradient(110deg, #b7a2ff, #7b75ff, #69c8ff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-description {
  color: var(--muted);
  max-width: 500px;
  font-size: 16px;
  line-height: 1.9;
  margin-bottom: 35px;
}

.hero-buttons {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.btn {
  padding: 15px 24px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 700;
  transition: .3s;
  cursor: pointer;
}

.btn-primary {
  background: var(--accent);
  color: #0b0914;
}

.btn-primary:hover {
  background: #c4b5fd;
  transform: translateY(-4px);
  box-shadow: 0 10px 35px #a78bfa33;
}

.btn-outline {
  border: 1px solid var(--border);
  color: white;
}

.btn-outline:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}

.hero-socials {
  display: flex;
  gap: 22px;
  margin-top: 42px;
}

.hero-socials a {
  font-size: 13px;
  color: var(--muted);
  transition: .3s;
}

.hero-socials a:hover {
  color: var(--accent);
}

/* PROFILE VISUAL */

.profile-area {
  position: relative;
  display: flex;
  justify-content: center;
}

.profile-frame {
  width: min(350px, 100%);
  aspect-ratio: 4 / 5;
  position: relative;
  border-radius: 25px;
  background: linear-gradient(145deg, #26203d, #131927);
  border: 1px solid rgba(255,255,255,.13);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: .86;
  transition: .5s;
}

.profile-frame:hover img {
  transform: scale(1.06);
}

.profile-frame::after {
  content: "";
  position: absolute;
  inset: 50% 0 0;
  background: linear-gradient(transparent, #090b10);
  pointer-events: none;
}

.profile-label {
  position: absolute;
  bottom: 25px;
  left: 25px;
  z-index: 2;
}

.profile-label h3 {
  font-size: 19px;
}

.profile-label p {
  color: #bbb5d4;
  font-size: 12px;
  margin-top: 5px;
}

.floating-card {
  position: absolute;
  padding: 15px 20px;
  border: 1px solid var(--border);
  background: #171b26ed;
  backdrop-filter: blur(15px);
  border-radius: 12px;
  animation: float 4s ease-in-out infinite;
}

.floating-card.top {
  top: 13%;
  right: -45px;
}

.floating-card.bottom {
  bottom: 16%;
  left: -55px;
  animation-delay: 1.5s;
}

.floating-card strong {
  font-size: 20px;
  display: block;
}

.floating-card small {
  color: var(--muted);
  font-size: 10px;
}

@keyframes float {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

/* COMMON SECTIONS */

section:not(.hero) {
  padding: 110px 0;
}

.section-heading {
  margin-bottom: 55px;
}

.eyebrow {
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.section-heading h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(32px, 5vw, 48px);
  letter-spacing: -2px;
}

.section-heading p {
  color: var(--muted);
  margin-top: 15px;
  line-height: 1.8;
  max-width: 520px;
}

/* ABOUT */

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
  align-items: center;
}

.about-text {
  color: var(--muted);
  line-height: 2;
  font-size: 14px;
}

.about-text p + p {
  margin-top: 20px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 30px;
  transition: .3s;
}

.stat-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
}

.stat-card h3 {
  font-size: 38px;
  color: var(--accent);
  font-family: 'Space Grotesk';
}

.stat-card p {
  font-size: 12px;
  color: var(--muted);
  margin-top: 8px;
}

/* SKILLS */

.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.skill-card {
  padding: 28px 22px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 13px;
  transition: .3s;
}

.skill-card:hover {
  transform: translateY(-7px);
  background: var(--surface2);
  border-color: #a78bfa88;
}

.skill-icon {
  font-size: 28px;
  margin-bottom: 22px;
  color: var(--accent);
}

.skill-card h3 {
  font-size: 15px;
  margin-bottom: 10px;
}

.skill-card p {
  font-size: 12px;
  color: var(--muted);
  line-height: 1.7;
}

/* PROJECTS */

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
}

.project-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 15px;
  overflow: hidden;
  transition: .35s;
}

.project-card:hover {
  transform: translateY(-8px);
  border-color: #a78bfa88;
}

.project-image {
  height: 270px;
  overflow: hidden;
  background: #191c2b;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: .6s;
}

.project-card:hover .project-image img {
  transform: scale(1.07);
}

.project-info {
  padding: 25px;
}

.project-tag {
  color: var(--accent);
  font-size: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.project-info h3 {
  font-size: 21px;
  margin: 12px 0;
}

.project-info p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

.project-link {
  display: inline-block;
  margin-top: 20px;
  font-size: 12px;
  color: white;
}

/* EXPERIENCE */

.timeline {
  max-width: 750px;
  border-left: 1px solid #343044;
  margin-left: 10px;
}

.timeline-item {
  position: relative;
  padding: 0 0 45px 35px;
}

.timeline-item::before {
  content: "";
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--accent);
  position: absolute;
  left: -6px;
  top: 5px;
  box-shadow: 0 0 15px #a78bfa;
}

.timeline-item .date {
  color: var(--accent);
  font-size: 11px;
  letter-spacing: 1px;
}

.timeline-item h3 {
  font-size: 19px;
  margin: 10px 0 5px;
}

.timeline-item h4 {
  font-size: 13px;
  color: var(--muted);
  font-weight: 400;
  margin-bottom: 12px;
}

.timeline-item p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* CONTACT */

.contact-box {
  background: linear-gradient(120deg, #211a38, #111827);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 65px 30px;
  text-align: center;
}

.contact-box h2 {
  font-family: 'Space Grotesk';
  font-size: clamp(32px, 5vw, 50px);
  letter-spacing: -2px;
}

.contact-box p {
  color: var(--muted);
  margin: 20px auto 30px;
  line-height: 1.8;
  max-width: 480px;
}

/* FOOTER */

footer {
  border-top: 1px solid var(--border);
  padding: 30px 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
}

.footer-content p {
  color: var(--muted);
  font-size: 11px;
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  color: var(--muted);
  font-size: 12px;
}

/* SCROLL ANIMATION */

.reveal {
  opacity: 0;
  transform: translateY(35px);
  transition: opacity .8s ease, transform .8s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* MOBILE */

@media(max-width: 850px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 65px;
  }

  .hero-content {
    text-align: center;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-buttons,
  .hero-socials {
    justify-content: center;
  }

  .profile-area {
    max-width: 400px;
    margin: auto;
    width: 100%;
  }

  .about-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media(max-width: 650px) {
  nav {
    height: 70px;
  }

  .menu-btn {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 70px;
    left: 0;
    width: 100%;
    background: #10131c;
    padding: 25px 5%;
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
    border-bottom: 1px solid var(--border);
  }

  .nav-links.open {
    display: flex;
  }

  .nav-contact {
    display: none;
  }

  .hero h1 {
    letter-spacing: -3px;
  }

  .floating-card.top {
    right: -8px;
  }

  .floating-card.bottom {
    left: -8px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .project-image {
    height: 220px;
  }

  .skills-grid {
    grid-template-columns: 1fr 1fr;
  }

  section:not(.hero) {
    padding: 75px 0;
  }

  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}

@media(max-width: 380px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }

  .hero h1 {
    font-size: 45px;
  }
}
</style>
</head>

<body>

<div class="background-glow"></div>
<div class="background-glow two"></div>

<!-- NAVIGATION -->
<header>
  <nav class="container">
    <a href="#home" class="logo">ALEX<span>.</span></a>

    <ul class="nav-links" id="navLinks">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#experience">Experience</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>

    <a href="#contact" class="nav-contact">Let's Talk ↗</a>

    <button class="menu-btn" id="menuBtn"
      aria-label="Toggle navigation"
      aria-expanded="false">☰</button>
  </nav>
</header>

<!-- HERO -->
<main>
<section class="hero" id="home">
  <div class="container hero-grid">

    <div class="hero-content reveal">
      <div class="availability">
        <span class="status-dot"></span>
        Available for new opportunities
      </div>

      <h1>
        Hello, I'm<br>
        <span class="gradient-text">Alex Morgan.</span>
      </h1>

      <p class="hero-description">
        I'm a creative designer and digital developer
        passionate about building beautiful digital
        experiences, modern websites, and meaningful
        visual identities.
      </p>

      <div class="hero-buttons">
        <a href="#projects" class="btn btn-primary">
          Explore My Work ↗
        </a>

        <a href="#contact" class="btn btn-outline">
          Contact Me
        </a>
      </div>

      <div class="hero-socials">
        <a href="https://github.com/" target="_blank">GitHub ↗</a>
        <a href="https://linkedin.com/" target="_blank">LinkedIn ↗</a>
        <a href="https://instagram.com/" target="_blank">Instagram ↗</a>
      </div>
    </div>

    <div class="profile-area reveal">
      <div class="profile-frame">
        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800"
          alt="Profile portrait">
        <div class="profile-label">
          <h3>Alex Morgan</h3>
          <p>Designer & Developer</p>
        </div>
      </div>

      <div class="floating-card top">
        <strong>5+</strong>
        <small>Years of experience</small>
      </div>

      <div class="floating-card bottom">
        <strong>30+</strong>
        <small>Projects completed</small>
      </div>
    </div>

  </div>
</section>

<!-- ABOUT -->
<section id="about">
  <div class="container">
    <div class="section-heading reveal">
      <div class="eyebrow">01 / About Me</div>
      <h2>More than just a designer.</h2>
      <p>A little introduction about who I am and what I do.</p>
    </div>

    <div class="about-grid">
      <div class="about-text reveal">
        <p>
          I'm Alex, a multidisciplinary creative professional
          who enjoys combining technology, creativity, and
          thoughtful design to create exceptional digital work.
        </p>
        <p>
          My approach focuses on simplicity, functionality,
          and visual storytelling. I believe every project
          should have its own personality and purpose.
        </p>
        <p>
          Outside my professional work, I enjoy exploring
          new technologies, learning creative techniques,
          and experimenting with innovative ideas.
        </p>
      </div>

      <div class="stats reveal">
        <div class="stat-card">
          <h3>05+</h3>
          <p>Years of experience</p>
        </div>
        <div class="stat-card">
          <h3>30+</h3>
          <p>Completed projects</p>
        </div>
        <div class="stat-card">
          <h3>20+</h3>
          <p>Happy clients</p>
        </div>
        <div class="stat-card">
          <h3>10+</h3>
          <p>Technologies mastered</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- SKILLS -->
<section id="skills">
  <div class="container">
    <div class="section-heading reveal">
      <div class="eyebrow">02 / Expertise</div>
      <h2>My skills & abilities.</h2>
      <p>Tools and technologies I use to turn ideas into reality.</p>
    </div>

    <div class="skills-grid">

      <div class="skill-card reveal">
        <div class="skill-icon">✳</div>
        <h3>UI / UX Design</h3>
        <p>Creating intuitive interfaces and thoughtful user experiences.</p>
      </div>

      <div class="skill-card reveal">
        <div class="skill-icon">⌘</div>
        <h3>Web Development</h3>
        <p>Building modern, responsive and interactive websites.</p>
      </div>

      <div class="skill-card reveal">
        <div class="skill-icon">◈</div>
        <h3>Graphic Design</h3>
        <p>Creating visual identities, graphics and digital assets.</p>
      </div>

      <div class="skill-card reveal">
        <div class="skill-icon">▶</div>
        <h3>Video Editing</h3>
        <p>Visual storytelling, cinematic editing and motion graphics.</p>
      </div>

    </div>
  </div>
</section>

<!-- PROJECTS -->
<section id="projects">
  <div class="container">
    <div class="section-heading reveal">
      <div class="eyebrow">03 / Portfolio</div>
      <h2>Selected projects.</h2>
      <p>A collection of creative work, experiments and digital projects.</p>
    </div>

    <div class="projects-grid">

      <article class="project-card reveal">
        <div class="project-image">
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000"
            alt="Website design project">
        </div>
        <div class="project-info">
          <span class="project-tag">Web Design / 2026</span>
          <h3>Digital Experience</h3>
          <p>A modern digital platform designed with a focus on simplicity and usability.</p>
          <a href="#" class="project-link">View Project ↗</a>
        </div>
      </article>

      <article class="project-card reveal">
        <div class="project-image">
          <img src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1000"
            alt="Graphic design project">
        </div>
        <div class="project-info">
          <span class="project-tag">Branding / 2026</span>
          <h3>Creative Identity</h3>
          <p>A complete visual identity exploring typography, colors and brand personality.</p>
          <a href="#" class="project-link">View Project ↗</a>
        </div>
      </article>

      <article class="project-card reveal">
        <div class="project-image">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000"
            alt="Development project">
        </div>
        <div class="project-info">
          <span class="project-tag">Development / 2025</span>
          <h3>Modern Web Platform</h3>
          <p>A responsive web experience built for performance and accessibility.</p>
          <a href="#" class="project-link">View Project ↗</a>
        </div>
      </article>

      <article class="project-card reveal">
        <div class="project-image">
          <img src="https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1000"
            alt="Video production project">
        </div>
        <div class="project-info">
          <span class="project-tag">Video / 2025</span>
          <h3>Visual Storytelling</h3>
          <p>A cinematic creative project combining editing, visuals and storytelling.</p>
          <a href="#" class="project-link">View Project ↗</a>
        </div>
      </article>

    </div>
  </div>
</section>

<!-- EXPERIENCE -->
<section id="experience">
  <div class="container">
    <div class="section-heading reveal">
      <div class="eyebrow">04 / Journey</div>
      <h2>My experience.</h2>
      <p>A brief overview of my professional journey.</p>
    </div>

    <div class="timeline reveal">

      <div class="timeline-item">
        <span class="date">2024 — PRESENT</span>
        <h3>Senior Creative Designer</h3>
        <h4>Creative Studio</h4>
        <p>Leading visual design projects and developing digital experiences for clients.</p>
      </div>

      <div class="timeline-item">
        <span class="date">2022 — 2024</span>
        <h3>Web Designer & Developer</h3>
        <h4>Digital Agency</h4>
        <p>Designed and developed responsive websites and digital products.</p>
      </div>

      <div class="timeline-item">
        <span class="date">2021 — 2022</span>
        <h3>Junior Designer</h3>
        <h4>Independent Projects</h4>
        <p>Started my professional creative journey through design and experimentation.</p>
      </div>

    </div>
  </div>
</section>

<!-- CONTACT -->
<section id="contact">
  <div class="container">
    <div class="contact-box reveal">
      <div class="eyebrow">05 / Get In Touch</div>
      <h2>Have an idea?<br><span class="gradient-text">Let's create it.</span></h2>

      <p>
        I'm always interested in meaningful collaborations
        and exciting new projects. Let's discuss your next idea.
      </p>

      <a href="mailto:hello@example.com" class="btn btn-primary">
        Say Hello ↗
      </a>
    </div>
  </div>
</section>
</main>

<!-- FOOTER -->
<footer>
  <div class="container footer-content">
    <a href="#home" class="logo">ALEX<span>.</span></a>

    <p>© 2026 Alex Morgan. All rights reserved.</p>

    <div class="footer-links">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </div>
  </div>
</footer>

<script>
/* MOBILE NAVIGATION */

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.textContent = isOpen ? '✕' : '☰';
  menuBtn.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.textContent = '☰';
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* SCROLL REVEAL */

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = 'home';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) {
      current = section.id;
    }
  });

  navItems.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === '#' + current
    );
  });
});
</script>

</body>
</html>
