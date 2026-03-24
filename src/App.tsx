/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Layers, 
  Cpu, 
  Globe, 
  ChevronRight,
  Menu,
  X,
  Terminal,
  Database,
  Layout
} from 'lucide-react';
import { Project, Experience, Skill } from './types';

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce solution with real-time inventory, payment integration, and admin dashboard.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "https://picsum.photos/seed/shop/800/600",
    github: "#",
    link: "#"
  },
  {
    title: "AI Content Generator",
    description: "Leveraging LLMs to generate high-quality marketing copy and blog posts based on user prompts.",
    tags: ["Next.js", "OpenAI API", "Tailwind CSS", "Prisma"],
    image: "https://picsum.photos/seed/ai/800/600",
    github: "#",
    link: "#"
  },
  {
    title: "Real-time Chat App",
    description: "Scalable messaging application with support for group chats, file sharing, and presence indicators.",
    tags: ["Socket.io", "Express", "React", "Redis"],
    image: "https://picsum.photos/seed/chat/800/600",
    github: "#",
    link: "#"
  }
];

const experiences: Experience[] = [
  {
    company: "Tech Solutions Inc.",
    role: "Senior Fullstack Developer",
    period: "2022 - Present",
    description: [
      "Led a team of 5 developers in rebuilding the core SaaS product using React and Node.js.",
      "Optimized database queries resulting in a 40% reduction in API latency.",
      "Implemented CI/CD pipelines that reduced deployment time by 60%."
    ]
  },
  {
    company: "Creative Web Agency",
    role: "Fullstack Developer",
    period: "2020 - 2022",
    description: [
      "Developed custom web applications for diverse clients ranging from startups to Fortune 500 companies.",
      "Integrated third-party APIs for mapping, payments, and social media.",
      "Mentored junior developers and conducted regular code reviews."
    ]
  }
];

const skills: Skill[] = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux", "Framer Motion"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB", "GraphQL"]
  },
  {
    category: "Tools & DevOps",
    items: ["Docker", "AWS", "Git", "CI/CD", "Vercel", "Firebase"]
  }
];

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter"
        >
          ABILASH<span className="text-emerald-500">.</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-zinc-600 hover:text-emerald-500 transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-zinc-200 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-zinc-600 hover:text-emerald-500"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-200 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-wider uppercase mb-6">
              Available for new opportunities
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9] mb-6">
              Fullstack <br />
              <span className="text-emerald-500">Developer</span>
            </h1>
            <p className="text-xl text-zinc-600 max-w-lg mb-8 leading-relaxed">
              Hi, I'm Hariprasath. I build scalable, high-performance web applications 
              with a focus on clean code and exceptional user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects" 
                className="px-8 py-4 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95"
              >
                View Projects
              </a>
              <a 
                href="#contact" 
                className="px-8 py-4 bg-white border border-zinc-200 rounded-xl font-medium hover:bg-zinc-50 transition-all hover:scale-105 active:scale-95"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/seed/developer/800/800" 
                alt="Hariprasath" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl shadow-xl -rotate-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                  <Terminal size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold">5+ Years</div>
                  <div className="text-xs text-zinc-500">Experience</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-32 bg-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl font-bold mb-4">My Tech Stack</h2>
          <p className="text-zinc-400 max-w-2xl">
            I use a modern set of tools to build robust applications from the ground up.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-zinc-800 bg-zinc-800/50 hover:border-emerald-500/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-700 flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                {i === 0 ? <Layout size={24} /> : i === 1 ? <Database size={24} /> : <Cpu size={24} />}
              </div>
              <h3 className="text-xl font-bold mb-6">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="px-3 py-1 rounded-lg bg-zinc-700 text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-zinc-600 max-w-2xl">
              A selection of my recent work, ranging from small tools to large-scale platforms.
            </p>
          </div>
          <a href="#" className="hidden md:flex items-center text-emerald-600 font-bold hover:underline">
            View all projects <ChevronRight size={20} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                  <a href={project.github} className="p-3 bg-white rounded-full hover:scale-110 transition-transform">
                    <Github size={20} className="text-zinc-900" />
                  </a>
                  <a href={project.link} className="p-3 bg-white rounded-full hover:scale-110 transition-transform">
                    <ExternalLink size={20} className="text-zinc-900" />
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-zinc-600 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-zinc-400">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-32 bg-zinc-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center">Work Experience</h2>
        
        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-zinc-200"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-4 border-zinc-50" />
              <div className="mb-2">
                <span className="text-sm font-bold text-emerald-600 uppercase tracking-wider">
                  {exp.period}
                </span>
                <h3 className="text-2xl font-bold">{exp.role}</h3>
                <p className="text-lg text-zinc-500 font-medium">{exp.company}</p>
              </div>
              <ul className="space-y-3 mt-4">
                {exp.description.map((item, j) => (
                  <li key={j} className="text-zinc-600 flex items-start">
                    <span className="mr-2 mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-300 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-bold mb-6">Let's work together</h2>
            <p className="text-xl text-zinc-600 mb-12 leading-relaxed">
              Have a project in mind or just want to say hi? Feel free to reach out. 
              I'm always open to discussing new projects and creative ideas.
            </p>
            
            <div className="space-y-6">
              <a href="mailto:hello@hariprasath.dev" className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Email</div>
                  <div className="font-bold">harikannan0908@gmail.com</div>
                </div>
              </a>
              <a href="#" className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Linkedin size={20} />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">LinkedIn</div>
                  <div className="font-bold">linkedin.com/in/hariprasath</div>
                </div>
              </a>
            </div>
          </div>

          <form className="space-y-6 p-8 rounded-3xl border border-zinc-100 bg-zinc-50/50">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" placeholder="your@email.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none" placeholder="How can I help you?"></textarea>
            </div>
            <button className="w-full py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all hover:scale-[1.02] active:scale-[0.98]">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <div className="text-sm text-zinc-500">
          © {new Date().getFullYear()} Hariprasath. Built with React & Tailwind.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Github size={20} /></a>
          <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Mail size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <ExperienceSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
