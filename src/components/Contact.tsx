import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';

export default function Contact() {
  const [state, handleSubmit] = useForm('xdenbppj');

  return (
    <section id="contact" className="py-24 border-t border-borderColor/50 reveal">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="font-space text-xs font-semibold tracking-wider text-accent uppercase block mb-2">
            06 · Contact
          </span>
          <h2 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-primary">
            Let's Connect
          </h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-space text-2xl font-bold text-primary">
                Reach out for opportunities.
              </h3>
              <p className="font-sans text-sm text-secondary leading-relaxed max-w-sm">
                I am actively seeking software engineering positions. Feel free to contact me directly via email or the form.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/5 border border-borderColor flex items-center justify-center text-accent shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="font-space text-[10px] font-bold uppercase tracking-wider text-secondary">
                    Email
                  </span>
                  <a
                    href="mailto:sanjaydineshpoyilath@gmail.com"
                    className="font-sans text-sm font-semibold text-primary block mt-0.5"
                    id="contact-info-email"
                  >
                    sanjaydineshpoyilath@gmail.com
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/5 border border-borderColor flex items-center justify-center text-accent shrink-0">
                  <Github size={18} />
                </div>
                <div>
                  <span className="font-space text-[10px] font-bold uppercase tracking-wider text-secondary">
                    GitHub
                  </span>
                  <a
                    href="https://github.com/sanjaydineshpoyilath-creator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm font-semibold text-primary block mt-0.5"
                    id="contact-info-github"
                  >
                    github.com/sanjaydineshpoyilath-creator
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/5 border border-borderColor flex items-center justify-center text-accent shrink-0">
                  <Linkedin size={18} />
                </div>
                <div>
                  <span className="font-space text-[10px] font-bold uppercase tracking-wider text-secondary">
                    LinkedIn
                  </span>
                  <a
                    href="https://www.linkedin.com/in/sanjay-dinesh-8984572a8/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm font-semibold text-primary block mt-0.5"
                    id="contact-info-linkedin"
                  >
                    linkedin.com/in/sanjay-dinesh-8984572a8
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/5 border border-borderColor flex items-center justify-center text-accent shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="font-space text-[10px] font-bold uppercase tracking-wider text-secondary">
                    Location
                  </span>
                  <span
                    className="font-sans text-sm font-semibold text-primary block mt-0.5"
                    id="contact-info-location"
                  >
                    Thrissur, Kerala, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7 bg-card border border-borderColor rounded-3xl p-8 shadow-sm">
            {state.succeeded ? (
              <div className="h-full flex flex-col justify-center items-center text-center py-16 px-4 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center text-success mb-2">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="font-space text-2xl font-bold text-primary">Message Sent!</h3>
                <p className="font-sans text-sm text-secondary max-w-sm leading-relaxed">
                  Thank you for reaching out. Your message has been sent successfully. I'll get back to you as soon as possible!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="form-name" className="font-space text-xs font-bold uppercase text-secondary">
                      Name
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-borderColor bg-background text-primary focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                      placeholder="John Doe"
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                      className="text-xs text-red-500 mt-1 block"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="form-email" className="font-space text-xs font-bold uppercase text-secondary">
                      Email
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-borderColor bg-background text-primary focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                      placeholder="john@example.com"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="text-xs text-red-500 mt-1 block"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="form-message" className="font-space text-xs font-bold uppercase text-secondary">
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-borderColor bg-background text-primary focus:outline-none focus:border-accent font-sans text-sm transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="text-xs text-red-500 mt-1 block"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-white font-sans text-sm font-semibold rounded-xl shadow-md focus:outline-none w-full sm:w-auto disabled:opacity-50 transition-opacity"
                  id="contact-form-submit"
                >
                  {state.submitting ? 'Sending...' : 'Send Message'}
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
