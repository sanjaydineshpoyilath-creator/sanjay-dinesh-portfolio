import ProjectCard from './ProjectCard';

export default function Projects() {
  const projectList = [
    {
      id: 'resume-screening',
      number: '01',
      title: 'AI Resume Screening System',
      description: 'AI-powered resume screening system that automates recruitment by parsing resumes and extracting candidate information.',
      features: [
        'Resume parsing',
        'Structured candidate information extraction',
        'NLP and ML based job/skill matching',
        'Applicant ranking',
      ],
      technologies: ['Python', 'Flask', 'NLP', 'Machine Learning'],
      githubUrl: 'https://github.com/sanjaydineshpoyilath-creator/AI-Resume-Screening-System',
      pipeline: ['Resume', 'NLP', 'AI', 'Ranking'],
    },
    {
      id: 'derma-ai',
      number: '02',
      title: 'DERMA AI — Skin Disease Detection',
      description: 'Deep learning system that classifies skin conditions from images and provides predictions through a web application.',
      features: [
        'Skin image classification',
        'CNN-based prediction',
        'Confidence scores',
        'Automated report generation',
      ],
      technologies: ['Python', 'Flask', 'Deep Learning', 'CNN'],
      githubUrl: 'https://github.com/sanjaydineshpoyilath-creator/AI-Skin-Disease-Detection',
      pipeline: ['Image', 'CNN', 'Prediction'],
    },
  ];

  // Strict check to ensure no extra or missing projects exist
  const isCorrectProjectCount = projectList.length === 2;
  if (!isCorrectProjectCount) {
    console.warn(`Warning: Expected 2 projects, found ${projectList.length}`);
  }

  return (
    <section id="projects" className="py-24 border-t border-borderColor/50 reveal bg-card/10">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="font-space text-xs font-semibold tracking-wider text-accent uppercase block mb-2">
            03 · Featured Work
          </span>
          <h2 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-primary">
            Projects
          </h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
