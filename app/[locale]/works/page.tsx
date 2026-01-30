'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Award, Users, Heart, BookOpen, Megaphone, Shield } from 'lucide-react';

export default function WorksPage() {
  const t = useTranslations('works');

  const achievements = [
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: t('achievements.0.title'),
      description: t('achievements.0.description'),
      color: 'from-blue-500 to-blue-700'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: t('achievements.1.title'),
      description: t('achievements.1.description'),
      color: 'from-green-500 to-green-700'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: t('achievements.2.title'),
      description: t('achievements.2.description'),
      color: 'from-red-500 to-red-700'
    }
  ];

  const impactStats = [
    { number: '50,000+', label: 'Lives Touched', icon: <Users className="w-6 h-6" /> },
    { number: '100+', label: 'Campaigns Led', icon: <Megaphone className="w-6 h-6" /> },
    { number: '25+', label: 'Awards Received', icon: <Award className="w-6 h-6" /> },
    { number: '15', label: 'Years of Service', icon: <Shield className="w-6 h-6" /> }
  ];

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
          <Award className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {t('title')}
          </h1>
        </motion.div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {impactStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border border-gray-700">
                  <div className="text-white mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
          >
            Key Achievements
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-lg border border-gray-700 hover:border-gray-600 transition-all duration-300 h-full">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${achievement.color} mb-6`}>
                    <div className="text-white">
                      {achievement.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-gray-100 transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <BookOpen className="w-16 h-16 mx-auto mb-6 text-white" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Continuing the Mission
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              His work continues through the countless lives he touched, the movements he inspired, 
              and the principles he stood for. Every act of courage, every stand for justice, 
              every voice raised against oppression carries forward his legacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all duration-300">
                Join the Movement
              </button>
              <button className="px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}