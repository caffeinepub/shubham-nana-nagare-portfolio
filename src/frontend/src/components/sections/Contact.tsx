import { useState, useEffect } from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import ContactForm from '../ContactForm';

export default function Contact() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-6xl">
        <h2
          className={`text-4xl sm:text-5xl font-bold text-neon-cyan text-center mb-16 transition-all duration-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
          }`}
        >
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
            className={`space-y-8 transition-all duration-600 delay-200 ${
              mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-electric-blue mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <a
                  href="mailto:shubhamnagare83@gmail.com"
                  className="flex items-center gap-4 text-gray-300 hover:text-neon-cyan transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
                    <Mail className="text-neon-cyan" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">shubhamnagare83@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/shubham-nagare-71006331b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-gray-300 hover:text-neon-cyan transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-electric-blue/10 flex items-center justify-center group-hover:bg-electric-blue/20 transition-colors">
                    <Linkedin className="text-electric-blue" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">LinkedIn</p>
                    <p className="font-medium">Shubham Nagare</p>
                  </div>
                </a>

                <a
                  href="https://github.com/shubhamnagare83"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-gray-300 hover:text-neon-cyan transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
                    <Github className="text-neon-cyan" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">GitHub</p>
                    <p className="font-medium">shubhamnagare83</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-600 delay-400 ${
              mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
