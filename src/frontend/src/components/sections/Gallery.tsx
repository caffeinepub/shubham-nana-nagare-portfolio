import { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';

const galleryImages = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  src: `/assets/generated/gallery-${i + 1}.jpeg`,
  alt: `Gallery photo ${i + 1}`,
}));

export default function Gallery() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-center justify-center mb-4">
            <Camera className="w-12 h-12 text-neon-cyan" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-neon-cyan glow-text">Photo</span>{' '}
            <span className="text-white">Gallery</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of moments captured through my lens
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-xl glass-card transition-all duration-1000 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <div className="text-center">
                  <p className="text-neon-cyan font-medium">Photo {image.id}</p>
                </div>
              </div>

              {/* Neon Glow Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 rounded-xl shadow-neon"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Decoration */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-block px-6 py-3 glass-card rounded-full">
            <p className="text-gray-400 text-sm">
              <span className="text-neon-cyan font-semibold">{galleryImages.length}</span> photos in collection
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
