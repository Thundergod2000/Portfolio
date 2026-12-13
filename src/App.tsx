import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import Skills from './components/Skills';
import type { PortfolioEnv } from './data';

export default function App() {
  const env: PortfolioEnv = {
    github: import.meta.env.VITE_GITHUB ?? '#',
    linkedIn: import.meta.env.VITE_LINKEDIN ?? '#',
    email: import.meta.env.VITE_EMAIL ?? 'hello@example.com',
    location: import.meta.env.VITE_LOCATION ?? 'Remote',
  };

  return (
    <div className="min-h-screen selection:bg-accent selection:text-bg">
      <Nav env={env} />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Contact env={env} />
      <Footer env={env} />
    </div>
  );
}
