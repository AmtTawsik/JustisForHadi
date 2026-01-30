'use client';

import { useTranslations } from 'next-intl';
import { BookOpen, Quote, Clock } from 'lucide-react';
import { useEffect } from 'react';

export default function BiographyPage() {
  const t = useTranslations('biography');

  const chapters = [
    {
      number: 1,
      title: 'Early Life',
      subtitle: 'The seeds of courage',
      content: t('earlyLifeText'),
      quote: 'Every great journey begins with a single step toward justice.',
      emotion: 'In the beginning, there was hope...'
    },
    {
      number: 2,
      title: 'Voice of Resistance',
      subtitle: 'The awakening of a nation',
      content: t('activismText'),
      quote: 'When silence becomes complicity, speaking truth becomes revolutionary.',
      emotion: 'A turning point in history...'
    },
    {
      number: 3,
      title: 'Final Days',
      subtitle: 'The ultimate sacrifice',
      content: 'In his final days, Sharif knew that his voice had become more than words—it had become a movement. His courage in the face of adversity inspired millions to stand for what is right.',
      quote: 'The greatest leaders are those who sacrifice everything for the freedom of others.',
      emotion: 'The day everything changed...'
    },
    {
      number: 4,
      title: 'Eternal Legacy',
      subtitle: 'A light that never dims',
      content: t('legacyText'),
      quote: 'Death cannot silence a voice that echoes in the hearts of the righteous.',
      emotion: 'And so the legend lives on...'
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
          <BookOpen className="w-16 h-16 mx-auto mb-6 text-yellow-600 glow" />
          <h1 className="text-5xl md:text-7xl font-bold mb-6 cinematic-text">
            {t('title')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light italic">
            A documentary journey through the life of a man who became the conscience of a nation
          </p>
          <div className="mt-8 text-yellow-600/60 text-sm">
            This page honors a life that shaped a generation
          </div>
        </div>
      </section>

      {/* Documentary Chapters */}
      <section className="py-20">
        {chapters.map((chapter, index) => (
          <div key={index} className="mb-32">
            {/* Chapter Header */}
            <div className="max-w-6xl mx-auto px-4 mb-16 fade-in">
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 w-1 h-20 bg-gradient-to-b from-transparent via-yellow-600 to-transparent glow"></div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-yellow-600 text-lg font-mono">Chapter {chapter.number}</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-yellow-600/50 to-transparent"></div>
                  <Clock className="w-4 h-4 text-yellow-600/40" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 cinematic-text">
                  {chapter.title}
                </h2>
                <p className="text-xl text-gray-400 font-light italic mb-2">
                  {chapter.subtitle}
                </p>
                <p className="text-yellow-600/70 text-sm italic">
                  {chapter.emotion}
                </p>
              </div>
            </div>

            {/* Chapter Content */}
            <div className="max-w-6xl mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center fade-in`}>
                {/* Image Placeholder */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="bg-gradient-to-br from-gray-700 to-gray-900 h-96 rounded-lg flex items-center justify-center memory-blur hover:glow transition-all duration-1000 group">
                    <div className="text-center">
                      <div className="text-4xl mb-4 opacity-40 group-hover:opacity-70 transition-opacity">
                        {index === 0 ? '👶' : index === 1 ? '✊' : index === 2 ? '⚡' : '⭐'}
                      </div>
                      <span className="text-gray-400 text-lg font-light">{chapter.title}</span>
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''} breathing`}>
                  <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 font-light">
                    {chapter.content}
                  </p>
                  
                  {/* Chapter Quote */}
                  <blockquote className="relative pl-8 border-l-2 border-yellow-600/50 heartbeat">
                    <Quote className="absolute -left-2 -top-2 w-6 h-6 text-yellow-600 bg-black p-1 rounded-full" />
                    <p className="text-yellow-600 italic text-lg font-light leading-relaxed">
                      "{chapter.quote}"
                    </p>
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Chapter Separator */}
            {index < chapters.length - 1 && (
              <div className="max-w-4xl mx-auto mt-20 px-4 fade-in">
                <div className="h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent"></div>
                <div className="flex justify-center -mt-2">
                  <div className="w-4 h-4 bg-yellow-600 rounded-full opacity-50 glow"></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Final Memorial Quote */}
      <section className="py-32 bg-gradient-to-r from-gray-900 via-black to-gray-900 vignette">
        <div className="max-w-4xl mx-auto px-4 text-center breathing">
          <Quote className="w-12 h-12 mx-auto mb-8 text-yellow-600 opacity-50 glow" />
          <blockquote className="text-3xl md:text-4xl font-light text-gray-100 italic leading-relaxed mb-8 heartbeat">
            "The legacy of courage lives not in monuments of stone, 
            but in the hearts that continue to beat for justice."
          </blockquote>
          <div className="text-yellow-600 font-light tracking-wider">
            — In eternal memory of Sharif Osman Hadi
          </div>
          <div className="mt-8 w-32 h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent mx-auto"></div>
        </div>
      </section>
    </div>
  );
}