import { Code2, Globe, Server, Database, Brain, Settings, BookOpen } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 className="text-accent" size={20} />,
      skills: ['Python', 'C', 'C++', 'C#', 'Java', 'JavaScript'],
    },
    {
      title: 'Frontend',
      icon: <Globe className="text-accent" size={20} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      title: 'Backend & API',
      icon: <Server className="text-accent" size={20} />,
      skills: ['Flask', 'Django', 'Django REST Framework', 'REST API', 'JWT Authentication'],
    },
    {
      title: 'AI / Machine Learning',
      icon: <Brain className="text-accent" size={20} />,
      skills: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'CNN', 'NLP'],
    },
    {
      title: 'Databases',
      icon: <Database className="text-accent" size={20} />,
      skills: ['MySQL', 'SQL', 'SQLite'],
    },
    {
      title: 'Core Computer Science',
      icon: <BookOpen className="text-accent" size={20} />,
      skills: ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'DBMS'],
    },
    {
      title: 'Tools & Development',
      icon: <Settings className="text-accent" size={20} />,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
  ];


  return (
    <section id="skills" className="py-24 border-t border-borderColor/50 reveal">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="font-space text-xs font-semibold tracking-wider text-accent uppercase block mb-2">
            02 · My Stack
          </span>
          <h2 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-primary">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-card border border-borderColor shadow-sm flex flex-col"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/5 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="font-space text-base font-bold text-primary">
                  {category.title}
                </h3>
              </div>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-2.5 mt-auto">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="px-3.5 py-1.5 rounded-full bg-borderColor/30 dark:bg-borderColor/20 text-primary font-sans text-xs font-medium border border-borderColor/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
