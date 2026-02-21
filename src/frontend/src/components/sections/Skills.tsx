import { useState, useEffect } from 'react';
import SkillCard from '../SkillCard';

const skillCategories = [
  {
    title: 'Programming',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 80 },
    ],
  },
  {
    title: 'AI/ML',
    skills: [
      { name: 'LLM Concepts', level: 88 },
      { name: 'Prompt Engineering', level: 92 },
      { name: 'Model Evaluation', level: 85 },
      { name: 'AI Workflows', level: 87 },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'MongoDB', level: 82 },
    ],
  },
  {
    title: 'Web',
    skills: [
      { name: 'React', level: 88 },
      { name: 'Tailwind CSS', level: 90 },
    ],
  },
];

export default function Skills() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-6xl">
        <h2
          className={`text-4xl sm:text-5xl font-bold text-neon-cyan text-center mb-16 transition-all duration-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
          }`}
        >
          Skills & Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`glass-card p-6 hover:shadow-neon-lg transition-all duration-600 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="text-2xl font-bold text-electric-blue mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillCard
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={categoryIndex * 0.1 + skillIndex * 0.05}
                    mounted={mounted}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
