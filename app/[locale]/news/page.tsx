'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Newspaper, ExternalLink, Calendar, Clock, Video, Mic } from 'lucide-react';
import Image from 'next/image';

export default function NewsPage() {
  const t = useTranslations('news');

  const newsArticles = [
    {
      id: 1,
      title: 'Remembering Sharif Osman Hadi: A Voice That Changed a Nation',
      excerpt: 'An in-depth look at the life and impact of the activist who became the conscience of a generation.',
      source: 'The Daily Tribune',
      date: '2025-01-15',
      type: 'article',
      image: '/news-1.jpg',
      featured: true
    },
    {
      id: 2,
      title: 'Legacy of Courage: How One Man Inspired Millions',
      excerpt: 'Exploring the lasting impact of Sharif Osman Hadi\'s activism on modern democratic movements.',
      source: 'National Herald',
      date: '2025-01-14',
      type: 'article',
      image: '/news-2.jpg',
      featured: false
    },
    {
      id: 3,
      title: 'Documentary: The Voice of Resistance',
      excerpt: 'A comprehensive documentary chronicling the life and times of Sharif Osman Hadi.',
      source: 'Channel 24',
      date: '2025-01-13',
      type: 'video',
      image: '/news-3.jpg',
      featured: false
    },
    {
      id: 4,
      title: 'Interview: Colleagues Remember a True Leader',
      excerpt: 'Fellow activists and colleagues share their memories and experiences with Sharif.',
      source: 'Radio Freedom',
      date: '2025-01-12',
      type: 'audio',
      image: '/news-4.jpg',
      featured: false
    }
  ];

  const mediaLogos = [
    { name: 'The Daily Tribune', logo: '/media-logo-1.png' },
    { name: 'National Herald', logo: '/media-logo-2.png' },
    { name: 'Channel 24', logo: '/media-logo-3.png' },
    { name: 'Radio Freedom', logo: '/media-logo-4.png' },
    { name: 'Press International', logo: '/media-logo-5.png' },
    { name: 'News Network', logo: '/media-logo-6.png' }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'audio':
        return <Mic className="w-4 h-4" />;
      default:
        return <Newspaper className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center"
        >
          <Newspaper className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {t('title')}
          </h1>
        </motion.div>
      </section>

      {/* Featured Article */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {newsArticles.filter(article => article.featured).map((article) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden border border-gray-700 mb-16"
            >
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="relative h-64 md:h-full">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    {/* Fallback */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                      <Newspaper className="w-16 h-16 text-gray-400" />
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                    <div className="flex items-center gap-1 text-gray-400 text-sm">
                      {getTypeIcon(article.type)}
                      <span className="capitalize">{article.type}</span>
                    </div>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {article.title}
                  </h2>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-400">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(article.date)}
                      </div>
                      <div>{article.source}</div>
                    </div>
                    <button className="flex items-center gap-2 px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all duration-300">
                      Read More
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-white mb-16"
          >
            Recent Coverage
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.filter(article => !article.featured).map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden border border-gray-700 hover:border-gray-600 transition-all duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Fallback */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                    <Newspaper className="w-12 h-12 text-gray-400" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-1 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {getTypeIcon(article.type)}
                      <span className="capitalize">{article.type}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(article.date)}
                    </div>
                    <div>{article.source}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Partners */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-white mb-16"
          >
            Media Partners
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {mediaLogos.map((media, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                <div className="relative w-full h-12">
                  <Image
                    src={media.logo}
                    alt={media.name}
                    fill
                    className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Fallback */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-gray-400 text-xs text-center">{media.name}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}