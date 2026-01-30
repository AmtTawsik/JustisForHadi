'use client';

import { useTranslations } from 'next-intl';
import { Clock, Star, Zap, Heart, Crown } from 'lucide-react';
import { useEffect } from 'react';

export default function TimelinePage() {
  const t = useTranslations('timeline');
  
  const timelineEvents = [
    {
      year: t('events.0.year'),
      title: t('events.0.title'),
      description: t('events.0.description'),
      emotion: 'A soul destined for greatness enters the world',
      microCopy: 'The beginning of a legend',
      icon: <Star className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-700',
      significance: 'birth'
    },
    {
      year: t('events.1.year'),
      title: t('events.1.title'),
      description: t('events.1.description'),
      emotion: 'A turning point — the moment courage found its voice',
      microCopy: 'The day everything changed',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-green-500 to-green-700',
      significance: 'awakening'
    },
    {
      year: t('events.2.year'),
      title: t('events.2.title'),
      description: t('events.2.description'),
      emotion: 'When one voice became the voice of millions',
      microCopy: 'A nation found its conscience',
      icon: <Crown className="w-6 h-6" />,
      color: 'from-yellow-500 to-yellow-700',
      significance: 'transformation'
    },
    {
      year: t('events.3.year'),
      title: t('events.3.title'),
      description: t('events.3.description'),
      emotion: 'When heroes become eternal — a legacy that transcends time',
      microCopy: 'The moment immortality was born',
      icon: <Heart className="w-6 h-6" />,
      color: 'from-red-500 to-red-700',
      significance: 'transcendence'
    }
  ];

  useEffect(() => {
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
    <div className="pt-16 min-h-screen bg-black text-white film-grain">
      {/* Cinematic Hero */}
      <section className="relative h-96 flex items-center justify-center vignette">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
        
        <div className="text-center z-10 breathing">
          <div className="relative mb-8">
            <Clock className="w-16 h-16 mx-auto text-yellow-600 glow" style={{animation: 'pulse-glow 3s ease-in-out infinite'}} />
            <div className="absolute inset-0 w-16 h-16 mx-auto border-2 border-yellow-600/20 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 cinematic-text">
            Moments in History
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light italic">
            Every great life is measured not in years, but in moments that echo through eternity
          </p>
          <div className="mt-8 text-yellow-600/60 text-sm">
            This page chronicles the turning points of courage
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Timeline Line with Glow */}
            <div className="absolute left-8 lg:left-1/2 transform lg:-translate-x-1/2 w-1 h-full">
              <div className="w-full h-full bg-gradient-to-b from-yellow-600 via-yellow-500 to-yellow-600 opacity-30 blur-sm glow"></div>
              <div className="absolute inset-0 w-0.5 bg-gradient-to-b from-yellow-600 via-yellow-400 to-yellow-600 left-1/2 transform -translate-x-1/2"></div>
            </div>

            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-24 fade-in ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                style={{transitionDelay: `${index * 300}ms`}}
              >
                {/* Timeline Dot with Glow */}
                <div className="absolute left-8 lg:left-1/2 transform -translate-x-1/2 z-20">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${event.color} glow heartbeat`}>
                    <div className="w-full h-full rounded-full bg-gradient-to-r from-white/20 to-transparent flex items-center justify-center">
                      <div className="text-white text-xs">
                        {event.icon}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Card */}
                <div className={`w-full lg:w-5/12 ml-20 lg:ml-0 ${
                  index % 2 === 0 ? 'lg:mr-auto lg:pr-12' : 'lg:ml-auto lg:pl-12'
                }`}>
                  <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm p-8 rounded-lg border border-gray-700/50 hover:border-yellow-600/50 transition-all duration-500 breathing memory-blur hover:glow">
                    {/* Emotional Micro-copy */}
                    <div className="mb-4">
                      <span className="text-yellow-600 text-sm font-light italic">
                        {event.microCopy}
                      </span>
                    </div>

                    {/* Emotional Context */}
                    <div className="mb-4">
                      <p className="text-yellow-600/70 text-xs italic">
                        {event.emotion}
                      </p>
                    </div>

                    {/* Year */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl font-bold cinematic-text">
                        {event.year}
                      </span>
                      <div className="flex-1 h-px bg-gradient-to-r from-yellow-600/50 to-transparent"></div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-4 leading-tight heartbeat">
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed font-light mb-6">
                      {event.description}
                    </p>

                    {/* Significance Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`inline-block px-4 py-2 rounded-full text-xs font-medium bg-gradient-to-r ${event.color} text-white capitalize tracking-wider glow`}>
                        {event.significance}
                      </span>
                      <div className="text-yellow-600/40 text-xs">
                        Moment #{index + 1}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emotional Conclusion */}
      <section className="py-32 bg-gradient-to-r from-gray-900 via-black to-gray-900 vignette">
        <div className="max-w-4xl mx-auto px-4 text-center breathing">
          <div className="relative mb-8">
            <Clock className="w-12 h-12 mx-auto text-yellow-600 opacity-60 glow" />
            <div className="absolute inset-0 w-12 h-12 mx-auto border border-yellow-600/20 rounded-full animate-ping"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 cinematic-text">
            Time Stands Still
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-12 font-light heartbeat">
            While time moves forward, some moments become eternal. 
            His courage transcends the boundaries of years, 
            living forever in the hearts of those who believe in justice.
          </p>
          
          <div className="text-yellow-600 font-light tracking-wider text-lg breathing">
            The clock may stop, but the legacy ticks on...
          </div>
          <div className="mt-8 w-32 h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent mx-auto"></div>
        </div>
      </section>
    </div>
  );
}