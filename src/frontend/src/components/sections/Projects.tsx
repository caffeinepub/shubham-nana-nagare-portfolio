import { useState, useEffect } from 'react';
import ProjectCard from '../ProjectCard';
import { projects } from '../../data/projects';

export default function Projects() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-7xl">
        <h2
          className={`text-4xl sm:text-5xl font-bold text-neon-cyan text-center mb-16 transition-all duration-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
          }`}
        >
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} mounted={mounted} />
          ))}
        </div>
      </div>
    </section>
  );
}
