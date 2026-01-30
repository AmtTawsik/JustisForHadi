'use client';

import { useTranslations } from 'next-intl';
import { ChevronDown, Play, Volume2, VolumeX, Heart, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import MemorialTimer from '../../components/MemorialTimer';

export default function HomePage() {
  const t = useTranslations();
  const [isMuted, setIsMuted] = useState(true);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, delay: number}>>([]);

  useEffect(() => {
    // Generate floating light particles
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);

    // Fade in animations on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen film-grain">
      {/* Floating Light Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="fixed w-1 h-1 bg-yellow-200 rounded-full opacity-20 pointer-events-none z-10"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animation: `float 8s ease-in-out infinite ${particle.delay}s`
          }}
        />
      ))}

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center vignette">
        {/* Cinematic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
        </div>
        
        {/* Memorial Label */}
        <div className="absolute top-32 left-1/2 transform -translate-x-1/2 z-20 breathing">
          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-6 py-2 rounded-full border border-yellow-600/30 glow">
            <Heart className="w-4 h-4 text-red-400" />
            <span className="text-yellow-600 text-sm font-medium tracking-wider">IN LOVING MEMORY</span>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <blockquote className="text-2xl md:text-4xl lg:text-5xl font-light mb-12 text-gray-100 leading-relaxed heartbeat">
            <span className="text-yellow-600">"</span>
            {t('hero.quote')}
            <span className="text-yellow-600">"</span>
          </blockquote>

          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 cinematic-text">
              {t('hero.name')}
            </h1>
            <p className="text-xl md:text-2xl text-yellow-600 mb-3 font-medium tracking-wide breathing">
              {t('hero.subtitle')}
            </p>
            <p className="text-lg md:text-xl text-gray-300 font-light">
              {t('hero.lifespan')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group px-10 py-4 bg-gradient-to-r from-yellow-600 to-yellow-700 text-black font-semibold rounded-full hover:from-yellow-500 hover:to-yellow-600 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <span className="flex items-center gap-3">
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {t('hero.cta')}
              </span>
            </button>
            
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="p-4 border border-yellow-600/50 rounded-full hover:bg-yellow-600/10 transition-all duration-300 hover:scale-110 group"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-yellow-600 group-hover:text-yellow-400" />
              ) : (
                <Volume2 className="w-5 h-5 text-yellow-600 group-hover:text-yellow-400" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex flex-col items-center text-yellow-600/80 breathing">
            <span className="text-sm mb-3 font-light tracking-wider">Begin the Journey</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Emotional Introduction */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center fade-in">
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 font-light">
            This digital monument honors a life that shaped a generation. 
            Each page tells a story of courage, sacrifice, and an enduring legacy 
            that continues to inspire millions.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-yellow-600 to-transparent mx-auto"></div>
        </div>
      </section>

      {/* Sacred Memorial Time Counter - Cinematic Experience */}
      <section className="py-32 px-4 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden film-grain">
        {/* Atmospheric Elements */}
        <div className="absolute inset-0">
          {/* Light Rays */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-yellow-600/5 via-transparent to-transparent light-rays"></div>
          
          {/* Floating Memory Particles */}
          {particles.map((particle) => (
            <div
              key={`memory-${particle.id}`}
              className="absolute w-1 h-1 bg-yellow-200/20 rounded-full memory-particle"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y + 30}%`,
                animation: `memory-float ${8 + particle.delay}s ease-in-out infinite ${particle.delay}s`
              }}
            />
          ))}
          
          {/* Mist Effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent mist-drift"></div>
        </div>
        
        {/* Deep Vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent 40% via-transparent 70% to-black/80 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-20">
          {/* Poetic Introduction */}
          <div className="text-center mb-24 sacred-reveal">
            <div className="mb-12">
              <p className="text-2xl md:text-4xl font-serif text-gray-200 mb-4 tracking-wide leading-relaxed">
                {t('memorial.poetic1')}
              </p>
              <p className="text-2xl md:text-4xl font-serif text-gray-200 tracking-wide leading-relaxed">
                {t('memorial.poetic2')}
              </p>
            </div>
            
            <div className="w-48 h-px bg-gradient-to-r from-transparent via-yellow-600/40 to-transparent mx-auto mb-12"></div>
            
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 tracking-wider memorial-engraved">
              {t('memorial.sacredTime')}
            </h2>
          </div>

          {/* Memorial Ribbon */}
          <div className="flex justify-center mb-16">
            <div className="w-32 h-4 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 rounded-full opacity-60 memorial-ribbon"></div>
          </div>

          {/* Timer Container with Slow Zoom */}
          <div className="flex flex-col lg:flex-row gap-20 lg:gap-0 items-center justify-center memorial-zoom" style={{transitionDelay: '1000ms'}}>
            <MemorialTimer 
              title="Time Since the Attack"
              subtitle="The night that changed a nation forever."
              targetDate="2025-12-12T21:30:00+06:00"
              side="left"
            />
            
            <MemorialTimer 
              title="Time Since His Passing"
              subtitle="The moment a legacy became eternal."
              targetDate="2025-12-18T14:45:00+06:00"
              side="right"
            />
          </div>

          {/* Closing Narrative */}
          <div className="text-center mt-24 sacred-reveal" style={{transitionDelay: '1500ms'}}>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent mx-auto mb-12"></div>
            <p className="text-xl md:text-3xl font-serif text-gray-200 italic tracking-wide leading-relaxed">
              Time continues — but his courage stands eternal.
            </p>
          </div>

          {/* Ambient Sound Toggle */}
          <div className="fixed bottom-8 right-8 z-50">
            <button className="group p-4 bg-black/60 backdrop-blur-sm rounded-full border border-yellow-600/20 hover:border-yellow-600/40 transition-all duration-500">
              <Volume2 className="w-5 h-5 text-yellow-600/60 group-hover:text-yellow-600/80 transition-colors" />
              <span className="absolute -top-12 right-0 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Sacred Silence
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Preview Sections */}
      <section className="py-24 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-20 cinematic-text fade-in">
            Explore His Legacy
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: t('nav.biography'), 
                subtitle: 'The story of a remarkable soul',
                icon: '📖',
                emotion: 'A journey through time and memory'
              },
              { 
                title: t('nav.timeline'), 
                subtitle: 'Moments that changed history',
                icon: '⏳',
                emotion: 'Witness the turning points of courage'
              },
              { 
                title: t('nav.memorial'), 
                subtitle: 'Honor his eternal memory',
                icon: '🕯️',
                emotion: 'Light a candle for remembrance'
              }
            ].map((item, index) => (
              <div key={index} className="group cursor-pointer fade-in" style={{transitionDelay: `${index * 200}ms`}}>
                <div className="bg-gradient-to-br from-gray-800 to-black p-8 h-80 flex flex-col justify-end border border-gray-700 hover:border-yellow-600/50 transition-all duration-500 rounded-lg memory-blur hover:glow">
                  <div className="absolute top-6 left-6 text-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-500">
                    {item.icon}
                  </div>
                  <div className="relative">
                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-yellow-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm font-light mb-2">{item.subtitle}</p>
                    <p className="text-yellow-600/70 text-xs italic opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {item.emotion}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambient Sound UI */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full border border-yellow-600/20">
          <Sparkles className="w-4 h-4 text-yellow-600/60" />
          <span className="text-xs text-gray-400">Ambient</span>
          <button className="w-6 h-6 rounded-full bg-yellow-600/20 hover:bg-yellow-600/40 transition-colors">
            <div className="w-2 h-2 bg-yellow-600 rounded-full mx-auto"></div>
          </button>
        </div>
      </div>
    </div>
  );
}