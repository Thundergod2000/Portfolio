import { useState, type FormEvent } from 'react';
import { Globe, Mail, Send } from 'lucide-react';
import type { PortfolioEnv } from '../data';

interface ContactProps {
  env: Pick<PortfolioEnv, 'email' | 'location'>;
}

export default function Contact({ env }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
    <section id="contact" className="py-16 md:py-24 bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-surface border border-border rounded-xl p-8 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Addressing <span className="text-accent">real business challenges</span> with focused digital solutions.</h2>
            <p className="text-muted text-lg mb-10">
              From operational efficiency to customer experience and better visibility, the right technology can create lasting business advantage.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted">Email Me</p>
                  <p className="font-bold">{env.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted">Location</p>
                  <p className="font-bold">{env.location}</p>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium text-muted">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium text-muted">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium text-muted">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                value={formData.message}
                onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
                className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                placeholder="Your message here..."
                required
              />
            </div>
            {feedback ? (
              <p className={`text-sm ${feedback.includes('successfully') ? 'text-success' : 'text-danger'}`}>
                {feedback}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-accent hover:bg-accent/90 disabled:opacity-70 text-bg font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
