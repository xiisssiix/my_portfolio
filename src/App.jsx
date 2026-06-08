import { useState } from 'react';
import heroImage from './assets/hero-graphic.svg';
import projectsImage from './assets/projects-graphic.svg';
import aboutImage from './assets/about-graphic.svg';
import educationImage from './assets/education-graphic.svg';
import contactImage from './assets/contact-graphic.svg';

const projects = [
  {
    title: 'Team Project – Solar Cell E-Commerce Platform',
    description:
      'A high-performance e-commerce platform dedicated to solar energy systems. Integrated with seamless user journeys, product cataloging, and optimized conversion pathways.',
    role: 'Full-Stack Developer (focus on core architecture and dynamic database management)',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Node.js', 'React']
  },
  {
    title: 'Personal Project – China Sourcing & Smart Shopping Guide Web App',
    description:
      'A specialized app designed to streamline the sourcing process from China. Empowering users to discover, compare, and acquire budget-friendly, high-quality merchandise with intuitive navigation.',
    role: 'Solo Creator (from conceptualization and UX/UI layout to full-stack implementation)',
    tech: ['JavaScript', 'HTML', 'CSS', 'API Integration']
  }
];

const contacts = [
  {
    label: 'Email',
    value: 'felix.qiu@gmail.com',
    href: 'mailto:felix.qiu@gmail.com'
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/felixqiu',
    href: 'https://www.linkedin.com/in/felixqiu'
  },
  {
    label: 'GitHub',
    value: 'github.com/felixqiu',
    href: 'https://github.com/felixqiu'
  }
];

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const theme = darkMode
    ? {
        page: 'bg-slate-950 text-slate-100',
        nav: 'border-slate-700/60 bg-slate-900/70',
        section: 'border-slate-700/60 bg-slate-900/80',
        card: 'border-slate-700/50 bg-slate-950/85',
        panel: 'border-slate-700/70 bg-slate-950/90',
        muted: 'text-slate-400',
        accent: 'text-slate-200',
        button: 'border-slate-600/80 bg-slate-800/70',
        heroPanel: 'border-slate-700/70 bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-slate-800/90',
        linkHover: 'hover:bg-slate-800/90'
      }
    : {
        page: 'bg-slate-50 text-slate-900',
        nav: 'border-slate-200/70 bg-white/90',
        section: 'border-slate-200/70 bg-white/90',
        card: 'border-slate-200/80 bg-white',
        panel: 'border-slate-200/70 bg-slate-100',
        muted: 'text-slate-500',
        accent: 'text-slate-700',
        button: 'border-slate-300/80 bg-white/90',
        heroPanel: 'border-slate-200/70 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200',
        linkHover: 'hover:bg-slate-200/80'
      };

  return (
    <div>
      <div className={`min-h-screen transition-colors duration-500 ${theme.page}`}>
        <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
          <nav className={`mb-10 flex flex-col gap-4 rounded-[2rem] border p-5 shadow-glow backdrop-blur-xl md:flex-row md:items-center md:justify-between ${theme.nav}`}>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-sky-300">Felix Qiu</p>
              <p className={`mt-2 text-lg ${theme.accent}`}>Full-Stack Developer · MBA · Problem Solver</p>
            </div>
            <div className={`flex flex-wrap items-center gap-3 text-sm ${theme.muted}`}>
              <a href="#projects" className={`rounded-full border px-4 py-2 transition ${theme.button} hover:border-sky-400/60 hover:text-white`}>Projects</a>
              <a href="#about" className={`rounded-full border px-4 py-2 transition ${theme.button} hover:border-sky-400/60 hover:text-white`}>About</a>
              <a href="#contact" className={`rounded-full border px-4 py-2 transition ${theme.button} hover:border-sky-400/60 hover:text-white`}>Contact</a>
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                className={`rounded-full border px-4 py-2 transition ${theme.button} hover:border-sky-400/60 hover:text-white`}
              >
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </nav>

          <header className={`mb-12 overflow-hidden rounded-[2.5rem] border p-10 shadow-glow backdrop-blur-xl md:p-14 ${theme.section}`}>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Full-Stack Developer</p>
                <h1 className={`max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl ${theme.accent}`}>
                  Felix Qiu — bridging business strategy with clean, scalable engineering.
                </h1>
                <p className={`max-w-2xl text-base sm:text-lg ${theme.muted}`}>
                  A versatile Full-Stack Developer with a strong background in Mass Communication and an MBA. I build digital products that combine efficient architecture, polished UX, and real business impact.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className={`rounded-3xl border p-5 shadow-xl ${theme.card}`}>
                    <p className="text-sm uppercase tracking-[0.18em] text-sky-300">Specialty</p>
                    <p className={`mt-3 text-base ${theme.accent}`}>Web apps, architecture, hardware-aware engineering, and sustainable system design.</p>
                  </div>
                  <div className={`rounded-3xl border p-5 shadow-xl ${theme.card}`}>
                    <p className="text-sm uppercase tracking-[0.18em] text-sky-300">Approach</p>
                    <p className={`mt-3 text-base ${theme.accent}`}>From concept to production, I focus on clarity, reliability, and business-driven outcomes.</p>
                  </div>
                </div>
              </div>
              <div className={`hero-visual rounded-[2rem] border p-4 shadow-xl ${theme.heroPanel}`}>
                <img src={heroImage} alt="Hero illustration" className="section-image" />
              </div>
            </div>
          </header>

          <main className="space-y-10">
            <section className={`rounded-[2rem] border p-8 shadow-glow backdrop-blur-xl ${theme.section}`} id="projects">
              <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300">My Portfolio</p>
                  <h2 className={`mt-3 text-3xl font-semibold ${theme.accent}`}>Projects</h2>
                </div>
                <img src={projectsImage} alt="Projects illustration" className="section-image-small hidden xl:block" />
              </div>
              <div className="grid gap-6 xl:grid-cols-2">
                {projects.map((project) => (
                  <article key={project.title} className={`group overflow-hidden rounded-[1.9rem] border p-8 shadow-xl transition duration-500 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-slate-900/90 ${theme.card}`}>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className={`text-xl font-semibold ${theme.accent}`}>{project.title}</h3>
                      <span className="rounded-full bg-sky-500/10 px-3 py-1 text-sm text-sky-300">Featured</span>
                    </div>
                    <p className={`mt-4 ${theme.muted}`}>{project.description}</p>
                    <p className={`mt-5 text-sm ${theme.muted}`}>
                      <span className={`font-medium ${theme.accent}`}>Role:</span> {project.role}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.tech.map((item) => (
                        <span key={item} className={`rounded-full border px-3 py-1 text-sm transition group-hover:bg-sky-500/10 ${theme.card}`}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className={`rounded-[2rem] border p-8 shadow-glow backdrop-blur-xl ${theme.section}`} id="about">
              <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Beyond the Code</p>
                  <h2 className={`mt-3 text-3xl font-semibold ${theme.accent}`}>About Me & My Mindset</h2>
                </div>
                <img src={aboutImage} alt="About illustration" className="section-image-small hidden lg:block" />
              </div>
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className={`space-y-6 ${theme.muted}`}>
                  <p>
                    My passion for engineering goes beyond software. I am a lifelong builder and critical thinker. Whether I am architecting a database, analyzing a complex game of chess, assembling high-performance PCs, modifying automotive machinery, or implementing sustainable solar power systems—I thrive on dissecting complex systems, understanding how things work, and engineering optimal solutions from the ground up.
                  </p>
                  <p>
                    I combine business strategy with development discipline to deliver products that are not only elegant, but also operationally resilient and user-focused.
                  </p>
                </div>
                <div className={`rounded-[1.8rem] border p-6 shadow-xl ${theme.card}`}>
                  <h3 className={`text-lg font-semibold ${theme.accent}`}>Key strengths</h3>
                  <ul className={`mt-5 space-y-4 ${theme.muted}`}>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-400"></span>
                      Deep technical fluency across front-end, back-end and cloud-ready architecture.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-400"></span>
                      Analytical mindset shaped by MBA and Mass Communication.
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-400"></span>
                      Systems thinking for complex software, hardware, and sustainable solutions.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className={`rounded-[2rem] border p-8 shadow-glow backdrop-blur-xl ${theme.section}`}>
              <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Education</p>
                  <h2 className={`mt-3 text-3xl font-semibold ${theme.accent}`}>Academic Background</h2>
                </div>
                <img src={educationImage} alt="Education illustration" className="section-image-small hidden lg:block" />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className={`rounded-[1.8rem] border p-7 shadow-xl ${theme.card}`}>
                  <p className="text-sm uppercase tracking-[0.18em] text-sky-300">MBA</p>
                  <h3 className={`mt-4 text-xl font-semibold ${theme.accent}`}>Master of Business Administration</h3>
                  <p className={`mt-3 ${theme.muted}`}>Srinakharinwirot University</p>
                </div>
                <div className={`rounded-[1.8rem] border p-7 shadow-xl ${theme.card}`}>
                  <p className="text-sm uppercase tracking-[0.18em] text-sky-300">Bachelor</p>
                  <h3 className={`mt-4 text-xl font-semibold ${theme.accent}`}>Bachelor of Arts in Mass Communication</h3>
                  <p className={`mt-3 ${theme.muted}`}>Ramkhamhaeng University</p>
                </div>
              </div>
            </section>

            <section className={`rounded-[2rem] border p-8 shadow-glow backdrop-blur-xl ${theme.section}`} id="contact">
              <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Get in touch</p>
                  <h2 className={`mt-3 text-3xl font-semibold ${theme.accent}`}>Contact & Social</h2>
                </div>
                <img src={contactImage} alt="Contact illustration" className="section-image-small hidden lg:block" />
              </div>
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className={`space-y-5 ${theme.muted}`}>
                  <p>
                    Ready to collaborate? I enjoy working on web applications, sustainable technology, and product-led engineering. Let’s build something that scales.
                  </p>
                  <div className={`space-y-3 rounded-[1.8rem] border p-6 shadow-xl ${theme.card}`}>
                    {contacts.map((contact) => (
                      <a
                        key={contact.label}
                        href={contact.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`block rounded-2xl border px-4 py-4 transition ${theme.card} ${theme.linkHover} hover:border-sky-400/50`}
                      >
                        <span className="block text-sm text-sky-300">{contact.label}</span>
                        <span className={`mt-1 block text-base font-medium ${theme.accent}`}>{contact.value}</span>
                      </a>
                    ))}
                  </div>
                </div>
                <div className={`rounded-[1.8rem] border p-8 shadow-xl ${theme.card}`}>
                  <p className={theme.muted}>Preferred channels</p>
                  <div className="mt-6 space-y-5">
                    <div className={`rounded-3xl p-5 ${theme.panel} ${theme.muted}`}>
                      <p className="text-sm uppercase tracking-[0.18em] text-sky-300">Fast response</p>
                      <p className="mt-3">Email is best for project inquiries and collaboration proposals.</p>
                    </div>
                    <div className={`rounded-3xl p-5 ${theme.panel} ${theme.muted}`}>
                      <p className="text-sm uppercase tracking-[0.18em] text-sky-300">Professional network</p>
                      <p className="mt-3">LinkedIn is ideal for business strategy, consulting, and product partnerships.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
