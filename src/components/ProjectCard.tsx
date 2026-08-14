import { Github, CheckCircle2 } from 'lucide-react';

interface ProjectData {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  pipeline: string[];
}

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group rounded-3xl bg-card border border-borderColor shadow-sm flex flex-col overflow-hidden">
      
      {/* Decorative Abstract Visual Block at the top */}
      <div className="p-6 bg-gradient-to-br from-accent/5 to-accentSecondary/5 border-b border-borderColor/60 h-28 flex items-center justify-center relative overflow-hidden">
        {/* Abstract design elements */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-xl pointer-events-none" />
        
        {/* Pipeline flowchart */}
        <div className="flex items-center space-x-1.5 sm:space-x-3 z-10">
          {project.pipeline.map((step, idx) => (
            <div key={idx} className="flex items-center">
              <span className="px-2.5 py-1.5 rounded-xl font-space text-[10px] sm:text-xs font-semibold bg-card border border-borderColor/80 text-secondary shadow-sm">
                {step}
              </span>
              {idx < project.pipeline.length - 1 && (
                <span className="mx-1 sm:mx-1.5 text-accent/40 font-bold text-xs">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Card Content */}
      <div className="p-8 flex-1 flex flex-col">
        {/* Card Header (Project number & Title) */}
        <div className="flex items-start justify-between mb-4">
          <span className="font-space text-3xl font-extrabold text-accent/15 tracking-tight">
            {project.number}
          </span>
        </div>

        <h3 className="font-space text-xl sm:text-2xl font-bold text-primary mb-3">
          {project.title}
        </h3>

        <p className="font-sans text-sm text-secondary leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Key Features Section */}
        <div className="space-y-3 mb-8">
          <h4 className="font-space text-xs font-bold uppercase tracking-wider text-secondary">
            Key Features
          </h4>
          <ul className="space-y-2">
            {project.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5 font-sans text-sm text-secondary">
                <CheckCircle2 size={16} className="text-success shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Badges & GitHub CTA button */}
        <div className="mt-auto space-y-6">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-borderColor/20 dark:bg-borderColor/10 text-secondary font-sans text-xs font-medium border border-borderColor/30"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary focus:outline-none"
            id={`project-github-link-${project.id}`}
          >
            <Github size={18} />
            View on GitHub <span className="inline-block">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
