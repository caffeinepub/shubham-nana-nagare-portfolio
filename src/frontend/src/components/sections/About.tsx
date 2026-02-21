import { useState, useEffect } from 'react';

export default function About() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-4xl">
        <div
          className={`glass-card p-8 sm:p-12 transition-all duration-800 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2
            className={`text-4xl sm:text-5xl font-bold text-neon-cyan mb-8 transition-all duration-600 delay-200 ${
              mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            About Me
          </h2>

          <div
            className={`space-y-6 text-gray-300 text-lg leading-relaxed transition-all duration-800 delay-400 ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <p>
              Shubham Nana Nagare is a <span className="text-neon-cyan font-semibold">B.Tech CSE (AIML)</span> student at{' '}
              <span className="text-white font-semibold">Sanjivani University, Kopargaon, Maharashtra</span>.
            </p>

            <p>
              Passionate about <span className="text-electric-blue font-semibold">Artificial Intelligence</span>,{' '}
              <span className="text-electric-blue font-semibold">Large Language Models</span>, and{' '}
              <span className="text-electric-blue font-semibold">scalable AI systems</span>.
            </p>

            <p className="text-xl text-neon-cyan font-semibold pt-4">
              Long-term goal: Develop powerful LLM models and contribute to India's AI ecosystem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
