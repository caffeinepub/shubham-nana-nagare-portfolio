import { useState, useEffect } from 'react';
import TimelineItem from '../TimelineItem';

const experienceData = [
  {
    title: 'LLM Evaluation',
    description: 'Evaluated and assessed Large Language Model performance across various benchmarks and use cases.',
  },
  {
    title: 'AI Model Assessment',
    description: 'Conducted comprehensive assessments of AI models for accuracy, efficiency, and real-world applicability.',
  },
  {
    title: 'Workflow Optimization',
    description: 'Optimized AI workflows to improve efficiency and reduce computational overhead in production systems.',
  },
  {
    title: 'Real-World AI Systems',
    description: 'Gained hands-on exposure to deploying and maintaining AI systems in production environments.',
  },
];

export default function Experience() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="experience"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-4xl">
        <h2
          className={`text-4xl sm:text-5xl font-bold text-neon-cyan text-center mb-4 transition-all duration-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
          }`}
        >
          Experience
        </h2>

        <p
          className={`text-xl text-electric-blue text-center mb-16 transition-all duration-600 delay-200 ${
            mounted ? 'opacity-100' : 'opacity-0'
          }`}
        >
          LLM Internship (AI-focused role)
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan via-electric-blue to-neon-cyan glow-line" />

          <div className="space-y-12">
            {experienceData.map((item, index) => (
              <TimelineItem
                key={item.title}
                title={item.title}
                description={item.description}
                index={index}
                mounted={mounted}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
