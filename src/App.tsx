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
  Database, 
  Layout, 
  Server, 
  Cpu, 
  Globe,
  ChevronDown,
  Terminal,
  Layers,
  Send,
  User
} from 'lucide-react';

const SKILLS = [
  {
    category: "Business Enablement",
    icon: <Layout className="w-6 h-6" />,
    items: ["Workflow Design", "Process Automation", "Stakeholder Alignment", "Requirement Mapping"]
  },
  {
    category: "Product & Data",
    icon: <Server className="w-6 h-6" />,
    items: ["Operational Dashboards", "CRM Integrations", "Reporting Systems", "Customer Insights"]
  },
  {
    category: "Delivery & Scale",
    icon: <Cpu className="w-6 h-6" />,
    items: ["React", "Node.js", "Cloud Platforms", "APIs", "CI/CD"]
  }
];

const PROJECTS = [
  {
    title: "Operations Automation Platform",
    description: "Streamlined repetitive workflows and approvals, reducing manual effort and speeding up execution for business teams.",
    tech: ["Automation", "React", "APIs", "Cloud"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/ops/800/450"
  },
  {
    title: "Customer Insights Dashboard",
    description: "Delivered a clear reporting layer so leadership could act on performance data without waiting on manual reporting.",
    tech: ["Dashboards", "Analytics", "Data Integration", "UX"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/insights/800/450"
  },
  {
    title: "Digital Service Portal",
    description: "Created a self-service experience that improved customer support efficiency and strengthened digital engagement.",
    tech: ["Portal", "User Experience", "Integrations", "Scalability"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/portal/800/450"
  }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const env = {
    github: import.meta.env.VITE_GITHUB ?? '#',
    linkedIn: import.meta.env.VITE_LINKEDIN ?? '#',
    email: import.meta.env.VITE_EMAIL ?? 'hello@example.com',
    location: import.meta.env.VITE_LOCATION ?? 'Remote',
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL ?? 'http://localhost:8000'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || 'Unable to send message right now.');
      }

      setFeedback('Message sent successfully. I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Unable to send message right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span><span className="text-blue-400">Portfolio</span></span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <a href={env.github} target='_blank' rel="noopener noreferrer" className="p-2 hover:bg-slate-800 rounded-full transition-colors"><Github className="w-5 h-5" /></a>
            <a href={env.linkedIn} target='_blank' rel="noopener noreferrer" className="p-2 hover:bg-slate-800 rounded-full transition-colors"><Linkedin className="w-5 h-5" /></a>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-[128px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold tracking-wider uppercase mb-6 border border-blue-500/20">
                Business-focused technology partner
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                Turning <span className="gradient-text">business challenges</span> into practical digital solutions with measurable impact.
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                Technology is applied where it matters most: streamlining operations, strengthening decision-making, and accelerating outcomes that support growth.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
                  Explore Solutions <ChevronDown className="w-4 h-4" />
                </button>
                <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl border border-slate-800 transition-all">
                  Let’s Talk
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4">Enabling Business Growth Through Technology</h2>
              <p className="text-slate-400 max-w-xl">
                Business priorities are translated into practical solutions that reduce friction, improve visibility, and elevate customer experience.
              </p>
            </div>
            <div className="flex items-center gap-2 text-blue-400 font-mono text-sm">
              <Code2 className="w-4 h-4" />
              <span>Solution-focused delivery</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-8 group hover:border-blue-500/50 transition-all"
              >
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold mb-6">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => (
                    <span key={item} className="px-3 py-1 bg-slate-800/50 text-slate-300 text-sm rounded-md border border-slate-700/50">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Practical Solutions with Business Impact</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Each engagement is shaped around a clear business goal: reduce effort, improve visibility, and help teams operate with more confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card overflow-hidden group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 flex items-center justify-between">
                    {project.title}
                    <div className="flex gap-2">
                      <a href={project.github} className="p-1.5 hover:bg-slate-800 rounded-md transition-colors"><Github className="w-4 h-4" /></a>
                      <a href={project.link} className="p-1.5 hover:bg-slate-800 rounded-md transition-colors"><ExternalLink className="w-4 h-4" /></a>
                    </div>
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card p-8 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-6">Addressing <span className="text-blue-400">real business challenges</span> with focused digital solutions.</h2>
              <p className="text-slate-400 text-lg mb-10">
                From operational efficiency to customer experience and better visibility, the right technology can create lasting business advantage.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email Me</p>
                    <p className="font-bold">{env.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="font-bold">{env.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Message</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  placeholder="Your message here..."
                  required
                />
              </div>
              {feedback ? (
                <p className={`text-sm ${feedback.includes('successfully') ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {feedback}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-70 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2026 Business Technology Solutions. Built for impact, clarity, and growth.
          </p>
          <div className="flex gap-6">
            <a href={env.github} className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href={env.linkedIn} className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href={env.email} className="text-slate-500 hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
