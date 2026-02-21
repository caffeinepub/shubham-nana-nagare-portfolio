interface TimelineItemProps {
  title: string;
  description: string;
  index: number;
  mounted: boolean;
}

export default function TimelineItem({ title, description, index, mounted }: TimelineItemProps) {
  return (
    <div
      className={`relative pl-20 transition-all duration-600 ${
        mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-6 top-2 w-5 h-5 rounded-full bg-neon-cyan shadow-neon transition-all duration-400 ${
          mounted ? 'scale-100' : 'scale-0'
        }`}
        style={{ transitionDelay: `${index * 200 + 300}ms` }}
      />

      {/* Content */}
      <div className="glass-card p-6 hover:shadow-neon transition-all duration-300">
        <h3 className="text-xl font-bold text-electric-blue mb-2">{title}</h3>
        <p className="text-gray-300">{description}</p>
      </div>
    </div>
  );
}
