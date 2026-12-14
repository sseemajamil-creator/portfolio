
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Menu, X, Code2, Database, Globe, Layers3, Sparkles, ExternalLink,
  GraduationCap, Trophy, BriefcaseBusiness, Send, CheckCircle2, AlertCircle
} from 'lucide-react'
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const contactEmail = import.meta.env.VITE_CONTACT_TO_EMAIL;

const EMAIL = 'sseemajamil@gmail.com'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Certifications', '#certifications'],
  ['Achievements', '#achievements'],
  ['Contact', '#contact'],
]

const skillGroups = [
  {
    icon: Code2,
    title: 'Programming Languages',
    skills: ['Python'],
  },
  {
    icon: Globe,
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    icon: Layers3,
    title: 'Frameworks & Libraries',
    skills: ['React', 'Tailwind CSS', 'Django'],
  },
  {
    icon: Database,
    title: 'Databases',
    skills: ['MySQL'],
  },
  {
    icon: Code2,
    title: 'Tools & Platforms',
    skills: ['VS Code', 'Git', 'GitHub'],
  },
  {
    icon: BriefcaseBusiness,
    title: 'Domain Expertise',
    skills: ['Frontend Development', 'Full Stack Development'],
  },
]

const softSkills = [
  'Teamwork',
  'Adaptability',
  'Leadership',
  'Problem-solving',
  'Time Management',
]

const languages = [
  'Tamil – Native',
  'English – Moderate (Speaking, Reading, Writing)',
]

const activities = [
  'Recognized for best mini web projects during college workshop (Restaurant Website and Sports Club Website).',
  'Won prizes and trophies in college haiku competitions.',
  'Won prizes and medals in school and college speech competitions.',
  'Selected for the Nimirnthu Nill Hackathon Ideation Camp.',
]

const projects = [
  {
    number: '01',
    title: 'DigiQueue',
    tag: 'Digital Queue Management System',
    description:
      'DigiQueue is a smart digital queue management system designed to reduce long waiting lines in hospitals, banks, offices, and shops. Customers can take digital tokens and check their estimated waiting time in advance. It helps manage crowds efficiently and improves the overall service experience.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django', 'MongoDB'],
    points: [
      'Digital token generation for customers',
      'Estimated waiting time tracking',
      'Customer and queue management',
      'Backend business logic using Django',
      'MongoDB for storing user and queue information',
    ],
    github: 'https://github.com/sseemajamil-creator',
  },
  {
    number: '02',
    title: 'IssueSnap',
    tag: 'AI-Powered Civic Technology',
    description:
      'An AI-powered civic issue reporting and management system that helps citizens report local problems, upload images, track complaints, and allows administrators to manage resolutions.',
    stack: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    points: [
      'Citizen registration and login',
      'Image-based issue reporting',
      'Complaint ID generation',
      'Complaint status tracking',
      'Admin dashboard and complaint history',
    ],
    github: 'https://github.com/sseemajamil-creator/IssueSnap-Project',
  },
  {
    number: '03',
    title: 'Developer Portfolio',
    tag: 'Personal Website',
    description:
      'A responsive personal portfolio showcasing my education, technical skills, projects, achievements, and contact information.',
    stack: ['React', 'Tailwind CSS', 'EmailJS', 'Vite'],
    points: [
      'Responsive portfolio design',
      'Technical skills showcase',
      'Project showcase',
      'Email-enabled contact form',
    ],
    github: 'https://github.com/sseemajamil-creator',
  },
  {
  number: '04',
  title: 'Tourism Website',
  tag: 'Travel & Tourism',
  description:
    'A responsive tourism website that helps users explore tourist destinations, discover travel packages, and view detailed information about different places.',
  stack: ['React', 'JavaScript', 'CSS', 'Tailwind CSS'],
  points: [
    'Explore tourist destinations',
    'Travel package showcase',
    'Detailed package information',
    'Responsive user interface',
  ],
  github: 'https://github.com/saranyakpr/tourism',
},
]

const certifications = [
  {
    category: 'Internships & Training',
    items: [
      'Python Full Stack Internship – 15 Days',
      'Mobile App Development Internship – 10 Days',
      'Building Your First React Application Bootcamp – 2 Hours',
      'Python Full Stack Development Internship – 30 Days',
      'Python Full Stack Internship – RepuNext (Aug 2026)',
    ],
  },
  {
    category: 'Certifications',
    items: [
      'Introduction to Artificial Intelligence – IBM SkillsBuild (Sep 2024)',
      'Database and SQL – Infosys Springboard (May 2025)',
      'Building Your First React Application – NoviTech R&D Private Limited (Dec 2025)',
      'Python Full Stack – IPCS Global (Dec 2025)',
      'Big Data 301 – Infosys Springboard (Oct 2025)',
      'Customer Engagement: Problem Solving and Process Controls – IBM SkillsBuild (Feb 2026)',
      'Customer Engagement: Communication and Personality Dynamics – IBM SkillsBuild (Feb 2026)',
      'Artificial Intelligence Fundamentals – IBM SkillsBuild (Feb 2026)',
    ],
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className="mt-4 leading-7 text-soft">{description}</p>
      )}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState({ type: '', text: '' })

  const updateForm = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  
async function handleSubmit(event) {
  event.preventDefault();
  setStatus({ type: '', text: '' });

  if (!serviceId || !templateId || !publicKey) {
    setStatus({
      type: 'error',
      text: 'EmailJS configuration is missing. Please check your .env file.',
    });
    return;
  }

  setSending(true);

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        name: form.name,
        email: form.email,
        title: form.subject || 'Portfolio contact enquiry',
        message: form.message,
      },
      { publicKey }
    );

    setStatus({
      type: 'success',
      text: 'Your message has been sent successfully!',
    });

    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

  } catch (error) {
    console.error('EmailJS error:', error);

    setStatus({
      type: 'error',
      text: error?.text || 'Message could not be sent. Please try again.',
    });

  } finally {
    setSending(false);
  }
}


  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="pointer-events-none fixed inset-0 -z-0 opacity-70">
        <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-teal-400/10 blur-[130px]" />
        <div className="absolute -right-40 top-[42rem] h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl">
        <nav className="container-shell flex h-[76px] items-center justify-between">
          <a href="#home" className="font-display text-xl font-bold tracking-tight">
            seema<span className="text-accent">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-soft transition hover:text-accent"
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full border border-accent/50 px-5 py-2.5 text-sm font-semibold text-accent transition hover:bg-accent hover:text-ink md:inline-flex"
          >
            Let's talk <ArrowUpRight size={16} className="ml-2" />
          </a>

          <button
            className="md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-panel px-6 py-4 md:hidden">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-soft"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10">

        {/* HOME */}
        <section
          id="home"
          className="container-shell grid min-h-[calc(100vh-76px)] items-center gap-14 py-20 lg:grid-cols-[1.2fr_.8fr]"
        >
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-4 py-2 text-xs font-semibold tracking-wide text-accent">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              OPEN TO ENTRY-LEVEL OPPORTUNITIES
            </div>

            <p className="mb-4 font-display text-lg text-soft">Hello, I'm</p>

            <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Seema <span className="text-accent">Jamil.S</span>
            </h1>

            <h2 className="mt-6 font-display text-2xl font-semibold text-white sm:text-3xl">
              Aspiring Full Stack Developer
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-soft">
              I’m a Computer Science and Engineering student who enjoys building
              clean, useful web experiences. I’m growing my skills across
              frontend development, Python, and full-stack technologies.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center rounded-full bg-accent px-6 py-3.5 font-bold text-ink transition hover:-translate-y-1 hover:shadow-glow"
              >
                Explore my work <ArrowUpRight size={17} className="ml-2" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:border-accent hover:text-accent"
              >
                Contact me <Mail size={17} className="ml-2" />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-5 text-sm text-soft">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-accent" />
                Tamil Nadu, India
              </span>

              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 transition hover:text-accent"
              >
                <Mail size={15} className="text-accent" />
                {EMAIL}
              </a>

              <a
                href="tel:9865933738"
                className="inline-flex items-center gap-2 transition hover:text-accent"
              >
                <Mail size={15} className="text-accent" />
                +91 98659 33738
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rotate-6 rounded-[2.5rem] border border-accent/15" />

            <div className="relative rounded-[2rem] border border-white/10 bg-panel p-7 shadow-glow sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[.22em] text-soft">
                  Developer profile
                </span>
                <Sparkles className="text-accent" size={20} />
              </div>

              <div className="my-10 flex h-40 w-40 items-center justify-center rounded-full border border-accent/30 bg-accent/[0.08] font-display text-6xl font-bold text-accent">
                SJ
              </div>

              <h3 className="font-display text-2xl font-bold">Seema Jamil</h3>
              <p className="mt-2 text-sm text-soft">
                B.E. Computer Science & Engineering
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.07] bg-ink/70 p-4">
                  <p className="font-display text-2xl font-bold text-accent">8.4</p>
                  <p className="mt-1 text-xs text-soft">CGPA</p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-ink/70 p-4">
                  <p className="font-display text-2xl font-bold text-accent">2027</p>
                  <p className="mt-1 text-xs text-soft">Graduation</p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  aria-label="GitHub profile"
                  href="https://github.com/sseemajamil-creator"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <Github size={18} />
                </a>

                <a
                  aria-label="LinkedIn profile"
                  href="https://www.linkedin.com/in/seema-jamil-803318357"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  aria-label="Email Seema"
                  href={`mailto:${EMAIL}`}
                  className="social-link"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 hidden items-center gap-3 rounded-2xl border border-white/10 bg-panel px-5 py-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-accent/10 p-2 text-accent">
                <Code2 size={20} />
              </div>
              <div>
                <p className="text-sm font-bold">Always learning</p>
                <p className="text-xs text-soft">Building one project at a time</p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT AND EDUCATION */}
        <section
          id="about"
          className="section-wrap border-y border-white/[0.06] bg-white/[0.015]"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="A LITTLE ABOUT ME"
              title="Curious mind. Practical builder."
              description="A passionate learner with strong skills in web technologies such as HTML, CSS, and JavaScript, and a foundational understanding of programming. My goal is to build interactive, efficient, and visually appealing applications while continuously improving my coding abilities."
            />

            <div className="grid gap-5 md:grid-cols-2">
              <div className="info-card">
                <div className="mb-5 inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                  <GraduationCap />
                </div>

                <h3 className="font-display text-xl font-bold">Education</h3>

                <div className="mt-4">
                  <p className="font-semibold text-white">
                    B.E. Computer Science and Engineering
                  </p>
                  <p className="mt-1 text-soft">JP College of Engineering</p>
                  <p className="mt-1 text-sm text-soft">2023 – 2027 (Pursuing)</p>
                  <div className="mt-3">
                    <span className="tag">CGPA: 8.2</span>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold text-white">
                    Higher Secondary (12th)
                  </p>
                  <p className="mt-1 text-sm text-soft">
                    Punitha Arulapper Hr. Sec. School, Avudayanoor, Tenkasi
                  </p>
                  <p className="mt-1 text-sm text-soft">
                    2022 – 2023 | 72.3%
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold text-white">Secondary (10th)</p>
                  <p className="mt-1 text-sm text-soft">
                    St. Joseph High School, Veikalipatty, Tenkasi
                  </p>
                  <p className="mt-1 text-sm text-soft">
                    2020 – 2021 | Pass
                  </p>
                </div>
              </div>

              <div className="info-card">
                <div className="mb-5 inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                  <BriefcaseBusiness />
                </div>

                <h3 className="font-display text-xl font-bold">Career Focus</h3>

                <p className="mt-3 leading-7 text-soft">
                  I’m interested in entry-level opportunities in software
                  development, frontend development, and full-stack engineering,
                  where I can contribute while continuing to learn.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="tag">Software Development</span>
                  <span className="tag">Frontend</span>
                  <span className="tag">Full Stack</span>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <h3 className="font-display text-lg font-bold">Soft Skills</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {softSkills.map(skill => (
                      <span className="tag" key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <h3 className="font-display text-lg font-bold">Languages Known</h3>
                  <div className="mt-4 space-y-3">
                    {languages.map(language => (
                      <p className="text-sm text-soft" key={language}>
                        <CheckCircle2 size={16} className="mr-2 inline text-accent" />
                        {language}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section-wrap">
          <div className="container-shell">
            <SectionHeading
              eyebrow="WHAT I WORK WITH"
              title="Technical skills"
              description="Technologies and tools I have worked with or am currently learning."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map(({ icon: Icon, title, skills }) => (
                <div className="info-card" key={title}>
                  <div className="mb-5 inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                    <Icon />
                  </div>
                  <h3 className="mb-5 font-display text-lg font-bold">{title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map(skill => (
                      <span key={skill} className="tag">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="section-wrap border-y border-white/[0.06] bg-white/[0.015]"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Projects I've built"
              description="A few projects that reflect my interest in solving practical problems through software."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map(project => (
                <article key={project.number} className="project-card">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-4xl font-bold text-accent/40">
                      {project.number}
                    </span>
                    <span className="rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1.5 text-xs font-semibold text-accent">
                      {project.tag}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-7 text-soft">{project.description}</p>

                  <ul className="mt-5 space-y-2.5">
                    {project.points.map(point => (
                      <li key={point} className="flex gap-2 text-sm text-soft">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.stack.map(item => (
                      <span className="tag" key={item}>{item}</span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-accent hover:gap-3"
                  >
                    View on GitHub <ArrowUpRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="section-wrap">
          <div className="container-shell">
            <SectionHeading
              eyebrow="MILESTONES"
              title="Achievements & learning"
              description="Experiences that have helped me build confidence, communication skills, and a habit of continuous learning."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <div className="info-card">
                <Trophy className="mb-5 text-accent" size={25} />
                <h3 className="font-display text-lg font-bold">
                  Hackathon Participation
                </h3>
                <p className="mt-3 text-sm leading-7 text-soft">
                  My idea, “Nimirnthu Nill,” was selected at the Tenkasi Hackathon Ideation Camp.
                </p>
              </div>

              <div className="info-card">
                <Sparkles className="mb-5 text-accent" size={25} />
                <h3 className="font-display text-lg font-bold">
                  Awards & Recognition
                </h3>
                <p className="mt-3 text-sm leading-7 text-soft">
                  Received prizes and recognition in speech competitions, haiku, and symposium events.
                </p>
              </div>

              <div className="info-card">
                <Code2 className="mb-5 text-accent" size={25} />
                <h3 className="font-display text-lg font-bold">
                  Mini Web Projects
                </h3>
                <p className="mt-3 text-sm leading-7 text-soft">
                  Recognized for Restaurant Website and Sports Club Website projects during a college workshop.
                </p>
              </div>
            </div>

            <div className="info-card mt-6">
              <h3 className="font-display text-xl font-bold">
                Co-Curricular Activities
              </h3>

              <div className="mt-5 space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-accent" />
                    <p className="text-sm leading-7 text-soft">{activity}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section
          id="certifications"
          className="section-wrap border-y border-white/[0.06] bg-white/[0.015]"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="MY LEARNING JOURNEY"
              title="Certifications & Trainings"
              description="Professional training programs, internships, and certifications that helped me develop my technical and professional skills."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              {certifications.map((group, index) => (
                <div className="info-card" key={group.category}>
                  <div className="mb-5 inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                    {index === 0 ? <BriefcaseBusiness /> : <GraduationCap />}
                  </div>

                  <h3 className="mb-6 font-display text-xl font-bold">
                    {group.category}
                  </h3>

                  <div className="space-y-4">
                    {group.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex gap-3 border-b border-white/[0.07] pb-4 last:border-0"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-1 shrink-0 text-accent"
                        />
                        <p className="text-sm leading-6 text-soft">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="section-wrap border-t border-white/[0.06] bg-white/[0.015]"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="Have a project or opportunity?"
              description="I’m happy to connect about entry-level roles, internships, collaborations, or development projects. Send me a message below."
            />

            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <a href="tel:9865933738" className="contact-line">
                  <Mail className="text-accent" />
                  <span>
                    <small>Call me</small>
                    <strong>+91 98659 33738</strong>
                  </span>
                  <ArrowUpRight className="ml-auto" size={17} />
                </a>

                <a href={`mailto:${EMAIL}`} className="contact-line">
                  <Mail className="text-accent" />
                  <span>
                    <small>Email me</small>
                    <strong>{EMAIL}</strong>
                  </span>
                  <ArrowUpRight className="ml-auto" size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/in/seema-jamil-803318357"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-line"
                >
                  <Linkedin className="text-accent" />
                  <span>
                    <small>Connect on LinkedIn</small>
                    <strong>linkedin.com/in/seema-jamil</strong>
                  </span>
                  <ExternalLink className="ml-auto" size={17} />
                </a>

                <a
                  href="https://github.com/sseemajamil-creator"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-line"
                >
                  <Github className="text-accent" />
                  <span>
                    <small>Explore my code</small>
                    <strong>github.com/sseemajamil-creator</strong>
                  </span>
                  <ExternalLink className="ml-auto" size={17} />
                </a>

                <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/[0.05] p-5">
                  <p className="font-semibold text-accent">A quick note</p>
                  <p className="mt-2 text-sm leading-6 text-soft">
                    Please use the form to share your name, email address, and message.
                    Your message will be delivered to my inbox once EmailJS is configured.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/10 bg-panel p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="field-label">
                    Your name
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={updateForm}
                      placeholder="Enter your name"
                      className="field-input"
                    />
                  </label>

                  <label className="field-label">
                    Your email
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateForm}
                      placeholder="you@example.com"
                      className="field-input"
                    />
                  </label>
                </div>

                <label className="field-label mt-5 block">
                  Subject
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={updateForm}
                    placeholder="What would you like to discuss?"
                    className="field-input"
                  />
                </label>

                <label className="field-label mt-5 block">
                  Message
                  <textarea
                    required
                    minLength="10"
                    rows="5"
                    name="message"
                    value={form.message}
                    onChange={updateForm}
                    placeholder="Write your message..."
                    className="field-input resize-y"
                  />
                </label>

                {status.text && (
                  <div
                    role="status"
                    className={`mt-5 flex gap-2 rounded-xl p-3 text-sm ${
                      status.type === 'success'
                        ? 'bg-emerald-400/10 text-emerald-300'
                        : 'bg-red-400/10 text-red-300'
                    }`}
                  >
                    {status.type === 'success'
                      ? <CheckCircle2 size={18} />
                      : <AlertCircle size={18} />}
                    {status.text}
                  </div>
                )}

                <button
                  disabled={sending}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 font-bold text-ink transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? 'Sending message...' : 'Send message'}
                  <Send size={16} className="ml-2" />
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-soft">
                  Your details are used only to respond to your enquiry.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.07] py-8">
        <div className="container-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-soft">
            © {new Date().getFullYear()} Seema Jamil. Built with React & Tailwind CSS.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-white"
          >
            Back to top
            <ArrowDown className="rotate-180" size={15} />
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
