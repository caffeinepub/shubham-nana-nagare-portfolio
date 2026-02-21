import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'shubham-portfolio';

  return (
    <footer className="relative bg-dark-bg border-t border-neon-cyan/20">
      {/* Glowing separator line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent glow-line" />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <p className="text-gray-400 text-center text-sm">
            © {currentYear} Shubham Nana Nagare | AI Engineer
          </p>
          
          <p className="text-gray-500 text-xs flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-neon-cyan fill-neon-cyan animate-pulse" size={12} /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-cyan hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
