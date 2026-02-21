import { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface Project {
  name: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  githubLink: string;
  impact: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  mounted: boolean;
}

export default function ProjectCard({ project, index, mounted }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`glass-card p-6 cursor-pointer hover:shadow-neon-lg transition-all duration-600 transform hover:scale-102 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{
        transitionDelay: `${index * 100}ms`,
        transform: isExpanded ? 'scale(1.02)' : 'scale(1)',
      }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-2xl font-bold text-neon-cyan">{project.name}</h3>
        <div
          className="transition-transform duration-300"
          style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          {isExpanded ? <ChevronUp className="text-electric-blue" /> : <ChevronDown className="text-electric-blue" />}
        </div>
      </div>

      <p className="text-gray-300 mb-4">{project.description}</p>

      {isExpanded && (
        <div
          className="space-y-4 border-t border-neon-cyan/20 pt-4 animate-fadeIn"
          style={{ animation: 'fadeIn 0.3s ease-out' }}
        >
          <div>
            <h4 className="text-electric-blue font-semibold mb-2">Problem</h4>
            <p className="text-gray-400 text-sm">{project.problem}</p>
          </div>

          <div>
            <h4 className="text-electric-blue font-semibold mb-2">Solution</h4>
            <p className="text-gray-400 text-sm">{project.solution}</p>
          </div>

          <div>
            <h4 className="text-electric-blue font-semibold mb-2">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full text-neon-cyan text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-electric-blue font-semibold mb-2">Impact</h4>
            <p className="text-gray-400 text-sm">{project.impact}</p>
          </div>

          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 text-neon-cyan hover:text-electric-blue transition-colors"
          >
            <ExternalLink size={16} />
            <span className="text-sm">View on GitHub</span>
          </a>
        </div>
      )}
    </div>
  );
}
