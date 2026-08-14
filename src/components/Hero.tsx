import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';

interface HeroProps {
  onViewProjects: () => void;
}

export default function Hero({ onViewProjects }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-16 flex items-center relative overflow-hidden bg-grid-pattern"
    >
      {/* Background radial glowing circles */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse duration-5000" />
      <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] bg-accentSecondary/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse duration-4000" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 space-y-8 animate-fade-up">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-space text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            OPEN TO WORK · SOFTWARE DEVELOPER
          </div>

          {/* Headings */}
          <div className="space-y-4">
            <h1 className="font-space text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-primary leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accentSecondary">Sanjay Dinesh</span>.
            </h1>
            <h2 className="font-space text-xl sm:text-2xl font-semibold text-secondary">
              MCA Graduate & Aspiring Software Developer
            </h2>
          </div>

          {/* Description */}
          <p className="font-sans text-base sm:text-lg text-secondary max-w-xl leading-relaxed">
            I build practical web applications, AI-powered tools, REST APIs and full-stack applications using Python and modern web technologies.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={onViewProjects}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-white font-sans text-sm font-semibold rounded-xl shadow-md focus:outline-none"
              id="hero-view-projects"
            >
              View Projects
              <ArrowRight size={16} />
            </button>
            <a
              href="/SANJAY'S _CV.pdf"
              download="Sanjay-Dinesh-Resume.pdf"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-card border border-borderColor text-primary font-sans text-sm font-semibold rounded-xl focus:outline-none"
              id="hero-download-resume"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-5 pt-4">
            <a
              href="https://github.com/sanjaydineshpoyilath"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-borderColor bg-card text-secondary focus:outline-none"
              title="GitHub"
              id="hero-social-github"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/sanjay-dinesh-8984572a8/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-borderColor bg-card text-secondary focus:outline-none"
              title="LinkedIn"
              id="hero-social-linkedin"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:sanjaydineshpoyilath@gmail.com"
              className="p-3 rounded-xl border border-borderColor bg-card text-secondary focus:outline-none"
              title="Email"
              id="hero-social-email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Right Side Visual */}
        <div className="lg:col-span-5 flex justify-center items-center relative select-none animate-fade-in lg:mt-0 mt-8">
          {/* Orbit rings background */}
          <div className="absolute w-[320px] h-[320px] border border-borderColor/40 rounded-full pointer-events-none -z-10" />
          <div className="absolute w-[440px] h-[440px] border border-borderColor/20 rounded-full pointer-events-none -z-10" />

          {/* Central Glassmorphic Core */}
          <div className="w-64 h-64 rounded-3xl glass border border-borderColor flex flex-col justify-center items-center shadow-2xl relative p-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent to-accentSecondary flex items-center justify-center text-white font-space font-bold text-2xl shadow-lg shadow-accent/20 animate-pulse">
              SD
            </div>
            <div className="mt-6 text-center">
              <div className="font-space text-lg font-bold text-primary">Core Developer</div>
              <div className="font-sans text-xs text-secondary mt-1">Python & Full-Stack</div>
            </div>
            {/* Embedded decorative graph line */}
            <div className="mt-6 w-full flex justify-center items-end gap-1.5 h-8">
              <span className="w-1 h-3 rounded-full bg-accentSecondary/40" />
              <span className="w-1 h-6 rounded-full bg-accent/60" />
              <span className="w-1 h-8 rounded-full bg-accent animate-pulse" />
              <span className="w-1 h-5 rounded-full bg-accentSecondary/80" />
              <span className="w-1 h-7 rounded-full bg-accent/70" />
              <span className="w-1 h-4 rounded-full bg-accentSecondary/50" />
            </div>
          </div>

          {/* Floating badging (Technology Tags) */}
          {/* Badge 1: Python */}
          <div className="absolute -top-4 left-6 flex items-center gap-2 px-4 py-2.5 rounded-2xl glass border border-borderColor shadow-lg animate-float">
            <span className="w-2 h-2 rounded-full bg-[#3776AB]" />
            <span className="font-space text-xs font-semibold text-primary">Python</span>
          </div>

          {/* Badge 2: Django */}
          <div className="absolute top-1/2 -left-12 flex items-center gap-2 px-4 py-2.5 rounded-2xl glass border border-borderColor shadow-lg animate-float-delayed">
            <span className="w-2 h-2 rounded-full bg-[#092E20]" />
            <span className="font-space text-xs font-semibold text-primary">Django</span>
          </div>

          {/* Badge 3: Flask */}
          <div className="absolute bottom-2 -left-2 flex items-center gap-2 px-4 py-2.5 rounded-2xl glass border border-borderColor shadow-lg animate-float">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-space text-xs font-semibold text-primary">Flask</span>
          </div>

          {/* Badge 4: React */}
          <div className="absolute -top-8 right-8 flex items-center gap-2 px-4 py-2.5 rounded-2xl glass border border-borderColor shadow-lg animate-float-delayed">
            <span className="w-2 h-2 rounded-full bg-[#61DAFB]" />
            <span className="font-space text-xs font-semibold text-primary">React</span>
          </div>

          {/* Badge 5: AI / ML */}
          <div className="absolute top-1/3 -right-10 flex items-center gap-2 px-4 py-2.5 rounded-2xl glass border border-borderColor shadow-lg animate-float">
            <span className="w-2 h-2 rounded-full bg-accentSecondary" />
            <span className="font-space text-xs font-semibold text-primary">AI / ML</span>
          </div>
        </div>
      </div>
    </section>
  );
}
