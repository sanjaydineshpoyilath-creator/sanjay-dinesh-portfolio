import { Award, ShieldCheck } from 'lucide-react';

export default function Certifications() {
  const certs = [
    {
      title: 'Web Development Fundamentals',
      issuer: 'IBM SkillsBuild',
      type: 'Fundamental Course',
    },
    {
      title: 'Python Developer',
      issuer: 'Sololearn',
      type: 'Developer Track',
    },
    {
      title: 'Introduction to C#',
      issuer: 'Sololearn',
      type: 'Language Course',
    },
    {
      title: 'Introduction to HTML',
      issuer: 'Sololearn',
      type: 'Frontend Course',
    },
    {
      title: 'Cloud Computing and Distributed Systems',
      issuer: 'NPTEL',
      type: 'Academic Certification',
    },
    {
      title: 'One Day Workshop on React & Node JS',
      issuer: 'Softroniics',
      type: 'Hands-on Workshop',
    },
    {
      title: '30-Hour Bootcamp in Full Stack with Python and Django',
      issuer: 'Ryphira',
      type: 'Development Bootcamp',
    },
  ];

  return (
    <section id="certifications" className="py-24 border-t border-borderColor/50 reveal bg-card/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="font-space text-xs font-semibold tracking-wider text-accent uppercase block mb-2">
            05 · Credentials
          </span>
          <h2 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-primary">
            Certifications & Courses
          </h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-card border border-borderColor shadow-sm flex items-start gap-4 group"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-accent/5 flex items-center justify-center shrink-0">
                <Award className="text-accent" size={22} />
              </div>

              {/* Text Info */}
              <div className="space-y-1">
                <span className="font-space text-[10px] font-bold uppercase tracking-wider text-accentSecondary/80">
                  {cert.type}
                </span>
                <h3 className="font-space text-sm font-bold text-primary leading-snug">
                  {cert.title}
                </h3>
                <p className="font-sans text-xs text-secondary flex items-center gap-1.5 mt-1">
                  <ShieldCheck size={13} className="text-success" />
                  {cert.issuer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
