'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Archive, FileText, Download, ExternalLink, Shield, Calendar, User } from 'lucide-react';

export default function SourcesPage() {
  const t = useTranslations('sources');

  const documents = [
    {
      id: 1,
      title: 'Official Biography - Government Records',
      type: 'PDF Document',
      size: '2.4 MB',
      date: '2025-01-10',
      source: 'National Archives',
      verified: true,
      category: 'Biography'
    },
    {
      id: 2,
      title: 'Speech Transcripts Collection (1993-2025)',
      type: 'PDF Collection',
      size: '15.7 MB',
      date: '2025-01-08',
      source: 'Parliamentary Records',
      verified: true,
      category: 'Speeches'
    },
    {
      id: 3,
      title: 'Press Conference Videos Archive',
      type: 'Video Archive',
      size: '1.2 GB',
      date: '2025-01-05',
      source: 'Media Archive Foundation',
      verified: true,
      category: 'Media'
    },
    {
      id: 4,
      title: 'Personal Letters and Correspondence',
      type: 'Scanned Documents',
      size: '45.3 MB',
      date: '2025-01-03',
      source: 'Family Estate',
      verified: true,
      category: 'Personal'
    },
    {
      id: 5,
      title: 'Academic Research Papers',
      type: 'PDF Collection',
      size: '8.9 MB',
      date: '2024-12-28',
      source: 'University Archives',
      verified: true,
      category: 'Academic'
    },
    {
      id: 6,
      title: 'Photographic Documentation',
      type: 'Image Archive',
      size: '234 MB',
      date: '2024-12-25',
      source: 'Historical Society',
      verified: true,
      category: 'Photos'
    }
  ];

  const categories = [
    { name: 'All', count: documents.length },
    { name: 'Biography', count: documents.filter(d => d.category === 'Biography').length },
    { name: 'Speeches', count: documents.filter(d => d.category === 'Speeches').length },
    { name: 'Media', count: documents.filter(d => d.category === 'Media').length },
    { name: 'Personal', count: documents.filter(d => d.category === 'Personal').length },
    { name: 'Academic', count: documents.filter(d => d.category === 'Academic').length },
    { name: 'Photos', count: documents.filter(d => d.category === 'Photos').length }
  ];

  const verificationSources = [
    {
      name: 'National Archives of Bangladesh',
      description: 'Official government repository for historical documents and records.',
      logo: '/archive-logo-1.png'
    },
    {
      name: 'Parliamentary Records Office',
      description: 'Maintains official transcripts and proceedings of parliamentary sessions.',
      logo: '/archive-logo-2.png'
    },
    {
      name: 'Media Archive Foundation',
      description: 'Preserves and digitizes historical media content and broadcasts.',
      logo: '/archive-logo-3.png'
    },
    {
      name: 'University Research Centers',
      description: 'Academic institutions contributing scholarly research and analysis.',
      logo: '/archive-logo-4.png'
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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
          <Archive className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-300">
            {t('subtitle')}
          </p>
        </motion.div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 px-4 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300"
              >
                {category.name} ({category.count})
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Documents Archive */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-white mb-16"
          >
            Document Archive
          </motion.h2>

          <div className="grid gap-6">
            {documents.map((document, index) => (
              <motion.div
                key={document.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.01 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border border-gray-700 hover:border-gray-600 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <FileText className="w-8 h-8 text-blue-400 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-white">
                            {document.title}
                          </h3>
                          {document.verified && (
                            <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded text-xs">
                              <Shield className="w-3 h-3" />
                              Verified
                            </div>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-2">
                          <span>{document.type}</span>
                          <span>{document.size}</span>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(document.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {document.source}
                          </div>
                        </div>
                        <span className="inline-block bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs">
                          {document.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                      View
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-white mb-16"
          >
            Verification Sources
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {verificationSources.map((source, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border border-gray-700"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-8 h-8 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {source.name}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {source.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Access Information */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Access & Usage
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              All documents in this archive are available for educational, research, and historical purposes. 
              We are committed to preserving and sharing the legacy of Sharif Osman Hadi for future generations. 
              For special access requests or additional materials, please contact our archive team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all duration-300">
                Contact Archive Team
              </button>
              <button className="px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300">
                Usage Guidelines
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}