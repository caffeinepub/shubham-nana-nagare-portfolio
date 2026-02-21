import { useState, useEffect } from 'react';

const taglines = [
  'Building Intelligent Systems',
  'Specializing in Large Language Models',
  'Future AI Model Architect',
];

export default function TypingAnimation() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTagline = taglines[currentIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayText.length < currentTagline.length) {
          setDisplayText(currentTagline.slice(0, displayText.length + 1));
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % taglines.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex]);

  return (
    <div className="text-2xl sm:text-3xl font-semibold text-neon-cyan h-12 flex items-center justify-center">
      <span>{displayText}</span>
      <span
        className="ml-1"
        style={{ animation: 'blink 0.8s infinite' }}
      >
        |
      </span>
    </div>
  );
}
