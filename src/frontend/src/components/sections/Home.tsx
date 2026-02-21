import { Github, Linkedin, Mail } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import TypingAnimation from '../TypingAnimation';
import CTAButton from '../CTAButton';

export default function Home() {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
          {/* Name and Title */}
          <div className="space-y-4">
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white"
              style={{ animation: 'scaleIn 0.6s ease-out 0.2s both' }}
            >
              Shubham Nana Nagare
            </h1>
            
            <p
              className="text-xl sm:text-2xl text-gray-300"
              style={{ animation: 'fadeIn 0.6s ease-out 0.4s both' }}
            >
              AI & Machine Learning Engineer | LLM Builder | Future AI Innovator
            </p>
          </div>

          {/* Typing Animation */}
          <div
            className="h-16 flex items-center justify-center"
            style={{ animation: 'fadeIn 0.6s ease-out 0.6s both' }}
          >
            <TypingAnimation />
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
            style={{ animation: 'fadeInUp 0.6s ease-out 0.8s both' }}
          >
            <CTAButton onClick={() => navigate({ to: '/projects' })}>
              View Projects
            </CTAButton>
            <CTAButton onClick={() => navigate({ to: '/vision' })} variant="secondary">
              Explore Vision
            </CTAButton>
            <CTAButton onClick={() => navigate({ to: '/contact' })} variant="outline">
              Contact Me
            </CTAButton>
          </div>

          {/* Social Icons */}
          <div
            className="flex items-center justify-center gap-6 pt-8"
            style={{ animation: 'fadeIn 0.6s ease-out 1s both' }}
          >
            <a
              href="https://www.linkedin.com/in/shubham-nagare-71006331b/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/shubhamnagare83"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Github size={24} />
            </a>
            <a
              href="mailto:shubhamnagare83@gmail.com"
              className="social-icon"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
