'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Flame, Heart, MessageCircle, Send, Star, Sparkles } from 'lucide-react';

export default function MemorialPage() {
  const t = useTranslations('memorial');
  const [candlesLit, setCandlesLit] = useState(1247);
  const [newTribute, setNewTribute] = useState('');
  const [lightParticles, setLightParticles] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [tributes, setTributes] = useState([
    {
      id: 1,
      name: 'A Grateful Soul',
      message: 'Your courage will forever inspire us to stand for what is right. In the darkest moments, your light guides us forward.',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      name: 'Fellow Dreamer',
      message: 'Thank you for showing us that one voice can change the world. Your sacrifice was not in vain.',
      timestamp: '5 hours ago'
    },
    {
      id: 3,
      name: 'Hopeful Heart',
      message: 'Your legacy lives on in every act of courage, every stand for justice. Rest in eternal peace.',
      timestamp: '1 day ago'
    }
  ]);

  const lightCandle = () => {
    setCandlesLit(prev => prev + 1);
    
    // Create light particles effect
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: 45 + Math.random() * 10,
      y: 40 + Math.random() * 10
    }));
    setLightParticles(newParticles);
    
    setTimeout(() => setLightParticles([]), 4000);
  };

  const submitTribute = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTribute.trim()) {
      const tribute = {
        id: Date.now(),
        name: 'Anonymous Soul',
        message: newTribute,
        timestamp: 'Just now'
      };
      setTributes([tribute, ...tributes]);
      setNewTribute('');
    }
  };

  const memorialQuotes = [
    "In the silence of remembrance, his voice still echoes.",
    "Some flames never die; they become eternal light.",
    "Heroes don't fade away; they become the stars we follow.",
    "His courage was a candle that lit a thousand others.",
    "In loving memory, we find the strength to carry on.",
    "The greatest tribute is to live the values he died for."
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
      {/* Floating Light Particles */}
      {lightParticles.map((particle) => (
        <div
          key={particle.id}
          className="fixed w-2 h-2 bg-yellow-400 rounded-full pointer-events-none z-50"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animation: 'float 4s ease-out forwards, fade-out 4s ease-out forwards'
          }}
        />
      ))}

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center vignette">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
        
        <div className="text-center z-10 breathing">
          <Heart className="w-16 h-16 mx-auto mb-6 text-red-400 glow heartbeat" />
          <h1 className="text-5xl md:text-7xl font-bold mb-6 cinematic-text">
            {t('title')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light italic">
            A sacred space where memories become eternal flames
          </p>
          <div className="mt-8 text-yellow-600/60 text-sm">
            This page honors the eternal spirit of courage
          </div>
        </div>
      </section>

      {/* Candle Lighting Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 cinematic-text">
            {t('tribute')}
          </h2>
          <p className="text-gray-300 mb-16 text-lg font-light leading-relaxed">
            Each candle represents a soul touched by his courage. 
            Light one to join the eternal vigil of remembrance.
          </p>

          {/* Candles Display */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-2xl mx-auto">
            {Array.from({ length: Math.min(candlesLit % 50, 50) }).map((_, index) => (
              <div
                key={index}
                className="relative"
                style={{
                  animation: `float 3s ease-in-out infinite ${index * 0.1}s, fade-in 0.5s ease-out ${index * 0.05}s`
                }}
              >
                <Flame className="w-6 h-6 text-orange-400 glow" />
                <div className="absolute inset-0 w-6 h-6 bg-orange-400 rounded-full opacity-10 blur-sm"></div>
              </div>
            ))}
          </div>

          {/* Counter */}
          <div className="text-center mb-12 breathing">
            <p className="text-4xl font-bold cinematic-text mb-2">
              {candlesLit.toLocaleString()}
            </p>
            <p className="text-gray-400 font-light">souls keeping the flame alive</p>
          </div>

          {/* Light Candle Button */}
          <button
            onClick={lightCandle}
            className="group relative px-12 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-500 overflow-hidden hover:scale-105 glow"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative flex items-center gap-3">
              <Flame className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Light a Candle
              <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </span>
          </button>
        </div>
      </section>

      {/* Memorial Quotes Wall */}
      <section className="py-24 px-4 bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16 cinematic-text fade-in">
            {t('quotes')}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {memorialQuotes.map((quote, index) => (
              <div
                key={index}
                className="breathing fade-in memory-blur hover:glow"
                style={{transitionDelay: `${index * 150}ms`}}
              >
                <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm p-8 rounded-lg border border-gray-700/50 hover:border-yellow-600/30 transition-all duration-500 h-full">
                  <Star className="w-6 h-6 text-yellow-400 mb-6 opacity-60 glow" />
                  <blockquote className="text-gray-100 italic text-lg leading-relaxed font-light heartbeat">
                    "{quote}"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tribute Messages */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16 cinematic-text fade-in">
            Leave a Tribute
          </h2>

          {/* Emotional Prompt */}
          <div className="text-center mb-12 fade-in">
            <p className="text-gray-300 text-lg font-light leading-relaxed">
              Share how his courage touched your heart. 
              Your words become part of his eternal story.
            </p>
          </div>

          {/* Tribute Form */}
          <form
            onSubmit={submitTribute}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm p-8 rounded-lg border border-gray-700/50 mb-16 breathing fade-in"
          >
            <textarea
              value={newTribute}
              onChange={(e) => setNewTribute(e.target.value)}
              placeholder="Share your thoughts, memories, or how his legacy inspires you..."
              className="w-full p-6 bg-gray-700/50 text-white rounded-lg border border-gray-600/50 focus:border-yellow-600/50 focus:outline-none resize-none backdrop-blur-sm font-light"
              rows={5}
            />
            <button
              type="submit"
              className="mt-6 px-8 py-3 bg-gradient-to-r from-yellow-600 to-yellow-700 text-black font-semibold rounded-full hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 flex items-center gap-3 hover:scale-105"
            >
              <Send className="w-4 h-4" />
              Share Your Tribute
            </button>
          </form>

          {/* Tributes List */}
          <div className="space-y-8">
            {tributes.map((tribute, index) => (
              <div
                key={tribute.id}
                className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm p-8 rounded-lg border border-gray-700/30 breathing fade-in"
                style={{transitionDelay: `${index * 100}ms`}}
              >
                <div className="flex items-start gap-6">
                  <MessageCircle className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0 glow" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-semibold text-white">{tribute.name}</span>
                      <span className="text-gray-400 text-sm">{tribute.timestamp}</span>
                    </div>
                    <p className="text-gray-300 leading-relaxed font-light">{tribute.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}