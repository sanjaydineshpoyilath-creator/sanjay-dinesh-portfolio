import { BookOpen, FileText } from 'lucide-react';

export default function Education() {
  const educationTimeline = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Nehru College of Engineering and Research Center, Pampady, Thrissur',
      years: '2024 - 2026',
      grade: 'CGPA: 7.5',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'College of Applied Science, Chelakkara, Thrissur',
      years: '2021 - 2024',
      grade: 'CGPA: 5.6',
    },
    {
      degree: '12th (Commerce with Computer Applications)',
      institution: 'GHSS Panjal, Thrissur',
      years: '2019 - 2021',
      grade: 'Percentage: 85%',
    },
    {
      degree: '10th Standard',
      institution: 'KVRHS School, Shoranur, Palakkad',
      years: '2018 - 2019',
      grade: 'Percentage: 90%',
    },
  ];

  return (
    <section id="education" className="py-24 border-t border-borderColor/50 reveal">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="font-space text-xs font-semibold tracking-wider text-accent uppercase block mb-2">
            04 · Academy
          </span>
          <h2 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-primary">
            Education & Publications
          </h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Two Column Layout: Left (Education Timeline), Right (Publications) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Timeline */}
          <div className="lg:col-span-7 space-y-8 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-borderColor">
            {educationTimeline.map((item, idx) => (
              <div key={idx} className="relative pl-10 group">
                {/* Timeline Dot Indicator */}
                <div className="absolute left-0 top-1.5 w-7.5 h-7.5 rounded-full border-2 border-borderColor bg-background flex items-center justify-center z-10">
                  <BookOpen size={12} className="text-secondary" />
                </div>

                {/* Content Card */}
                <div className="p-6 rounded-2xl bg-card border border-borderColor shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span className="font-space text-xs font-semibold text-accent bg-accent/5 px-2.5 py-1 rounded-md">
                      {item.years}
                    </span>
                    <span className="font-space text-xs font-bold text-success bg-success/5 px-2.5 py-1 rounded-md self-start sm:self-auto">
                      {item.grade}
                    </span>
                  </div>
                  <h3 className="font-space text-base font-bold text-primary mb-1">
                    {item.degree}
                  </h3>
                  <p className="font-sans text-sm text-secondary">
                    {item.institution}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Publications */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-space text-lg font-bold text-primary flex items-center gap-2 mb-4">
              <FileText className="text-accent" size={20} />
              Research Publications
            </h3>

            <div className="p-8 rounded-2xl bg-card border border-borderColor shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accentSecondary/5 rounded-full blur-xl pointer-events-none" />
              
              <span className="font-space text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/5 px-2.5 py-1 rounded-md inline-block mb-4">
                Research Paper
              </span>

              <h4 className="font-space text-base font-bold text-primary leading-snug mb-3">
                IoT-Based Remote Patient Monitoring System
              </h4>

              <p className="font-sans text-xs font-semibold text-secondary mb-4">
                Co-authored · International Journal of Research and Analytical Reviews (IJRAR)
              </p>

              <div className="w-full h-px bg-borderColor/60 my-4" />

              <ul className="space-y-3">
                <li className="font-sans text-sm text-secondary leading-relaxed flex items-start gap-2">
                  <span className="text-accent font-bold mt-0.5">•</span>
                  <span>Co-authored a research paper detailing an IoT-based remote patient monitoring system tracking real-time health parameters using sensor hardware.</span>
                </li>
                <li className="font-sans text-sm text-secondary leading-relaxed flex items-start gap-2">
                  <span className="text-accent font-bold mt-0.5">•</span>
                  <span>Covered cloud connectivity solutions and mobile dashboards enabling remote medical diagnostics and personalized patient care.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
