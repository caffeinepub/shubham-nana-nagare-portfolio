import { useEffect, useState } from 'react';

interface SkillCardProps {
  name: string;
  level: number;
  delay: number;
  mounted: boolean;
}

export default function SkillCard({ name, level, delay, mounted }: SkillCardProps) {
  const [animatedLevel, setAnimatedLevel] = useState(0);

  useEffect(() => {
    if (mounted) {
      const timeout = setTimeout(() => {
        setAnimatedLevel(level);
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [mounted, level, delay]);

  return (
    <div
      className={`group transition-all duration-500 ${
        mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
      }`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-white font-medium">{name}</span>
        <span className="text-neon-cyan text-sm">{animatedLevel}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-neon-cyan to-electric-blue rounded-full glow-bar transition-all duration-1000 ease-out"
          style={{
            width: mounted ? `${animatedLevel}%` : '0%',
            transitionDelay: `${delay + 0.2}s`,
          }}
        />
      </div>
    </div>
  );
}
