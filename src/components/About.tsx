import { GraduationCap, MapPin, Code, Languages } from 'lucide-react';

export default function About() {
  const infoCards = [
    {
      icon: <GraduationCap className="text-accent" size={24} />,
      title: 'Education',
      detail: 'MCA Graduate',
      sub: '2024–2026',
    },
    {
      icon: <MapPin className="text-accent" size={24} />,
      title: 'Location',
      detail: 'Thrissur, Kerala',
      sub: 'India',
    },
    {
      icon: <Code className="text-accent" size={24} />,
      title: 'Focus Areas',
      detail: 'Software & AI/ML',
      sub: 'Web Applications',
    },
    {
      icon: <Languages className="text-accent" size={24} />,
      title: 'Languages',
      detail: 'English & Malayalam',
      sub: 'Hindi & Tamil',
    },
  ];

  return (
    <section id="about" className="py-24 border-t border-borderColor/50 bg-card/20 reveal">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="font-space text-xs font-semibold tracking-wider text-accent uppercase block mb-2">
            01 · About Me
          </span>
          <h2 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-primary">
            Sanjay Dinesh
          </h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bio */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-space text-2xl font-bold text-primary">
              Passionate developer specializing in Python, Flask, and AI integrations.
            </h3>
            <p className="font-sans text-base text-secondary leading-relaxed">
              I am a Master of Computer Applications (MCA) graduate with hands-on experience building AI-powered web applications. My development experience spans across machine learning, natural language processing, and full-stack engineering.
            </p>
            <p className="font-sans text-base text-secondary leading-relaxed">
              I have designed and implemented end-to-end projects that solve real-world problems. These include building predictive algorithms, convolutional neural network (CNN) models for image analysis, and NLP-based automation workflows.
            </p>
            <p className="font-sans text-base text-secondary leading-relaxed">
              I am eager to contribute to collaborative, professional software engineering environments where I can apply my skills in backend programming and AI integration to write clean, maintainable, and efficient code.
            </p>
          </div>

          {/* Right Column: Cards Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {infoCards.map((card, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-borderColor shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/5 flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h4 className="font-space text-sm font-semibold text-secondary">
                  {card.title}
                </h4>
                <p className="font-sans text-base font-bold text-primary mt-1">
                  {card.detail}
                </p>
                <p className="font-sans text-xs text-secondary mt-0.5">
                  {card.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
