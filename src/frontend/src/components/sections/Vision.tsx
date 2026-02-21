import { useState, useEffect } from 'react';

export default function Vision() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="vision"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-5xl">
        <div
          className={`vision-card p-8 sm:p-16 text-center transition-all duration-800 ${
            mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h2
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-neon-cyan mb-8 transition-all duration-600 delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
            }`}
          >
            Building the Future of AI in India 🇮🇳
          </h2>

          <p
            className={`text-xl sm:text-2xl text-gray-300 leading-relaxed transition-all duration-800 delay-400 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            My mission is to create intelligent systems that solve real-world problems and develop
            next-generation Large Language Models that empower millions.
          </p>

          {/* Spotlight effect */}
          <div className="spotlight" />
        </div>
      </div>
    </section>
  );
}
