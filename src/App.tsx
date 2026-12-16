import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import { resolveContactEnv } from './contact';

export default function App() {
  const env = resolveContactEnv({
    VITE_GITHUB: import.meta.env.VITE_GITHUB,
    VITE_LINKEDIN: import.meta.env.VITE_LINKEDIN,
    VITE_EMAIL: import.meta.env.VITE_EMAIL,
    VITE_LOCATION: import.meta.env.VITE_LOCATION,
  });

  return (
    <div className="min-h-screen bg-bg text-text">
      <Nav env={env} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact env={env} />
      </main>
      <Footer env={env} />
    </div>
  );
}
