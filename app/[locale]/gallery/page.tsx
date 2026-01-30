'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera, Heart } from 'lucide-react';
import Image from 'next/image';

export default function GalleryPage() {
  const t = useTranslations('gallery');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const memoryArchive = [
    { 
      id: 1, 
      src: '/gallery-1.jpg', 
      caption: 'The spark of revolution in young eyes',
      poeticCaption: 'In this moment, destiny whispered its calling',
      alt: 'Sharif during early activism',
      era: 'The Beginning'
    },
    { 
      id: 2, 
      src: '/gallery-2.jpg', 
      caption: 'Voice of the voiceless, speaking truth to power',
      poeticCaption: 'When silence became impossible, courage found its voice',
      alt: 'Sharif speaking at a public rally',
      era: 'The Awakening'
    },
    { 
      id: 3, 
      src: '/gallery-3.jpg', 
      caption: 'United in purpose, bound by hope',
      poeticCaption: 'Together they stood, knowing history was watching',
      alt: 'Sharif with fellow activists',
      era: 'The Movement'
    },
    { 
      id: 4, 
      src: '/gallery-4.jpg', 
      caption: 'Among the people, for the people',
      poeticCaption: 'In their faces, he saw the future worth fighting for',
      alt: 'Sharif engaging with community',
      era: 'The Connection'
    },
    { 
      id: 5, 
      src: '/gallery-5.jpg', 
      caption: 'Truth spoken with unwavering conviction',
      poeticCaption: 'Every word carried the weight of a nation\'s dreams',
      alt: 'Sharif at press conference',
      era: 'The Voice'
    },
    { 
      id: 6, 
      src: '/gallery-6.jpg', 
      caption: 'Planting seeds of courage in young hearts',
      poeticCaption: 'The greatest legacy: inspiring others to carry the torch',
      alt: 'Sharif mentoring youth',
      era: 'The Legacy'
    },
    { 
      id: 7, 
      src: '/gallery-7.jpg', 
      caption: 'The final stand, the ultimate sacrifice',
      poeticCaption: 'In his last moments, he became eternal',
      alt: 'Sharif final public appearance',
      era: 'The Sacrifice'
    },
    { 
      id: 8, 
      src: '/gallery-8.jpg', 
      caption: 'When heroes become memories, memories become legends',
      poeticCaption: 'Love transcends loss, courage conquers death',
      alt: 'Memorial gathering',
      era: 'The Remembrance'
    },
  ];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % memoryArchive.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? memoryArchive.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div className="pt-16 min-h-screen film-grain">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center vignette">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="relative z-10 text-center max-w-4xl mx-auto px-4"
        >
          <motion.div
            animate={{ 
              rotateY: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotateY: { duration: 8, repeat: Infinity, ease: "linear" },
              scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="mb-8"
          >
            <Camera className="w-16 h-16 mx-auto text-yellow-600 opacity-80" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 cinematic-text">
            Memory Archive
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed"
          >
            Frozen moments that tell the story of a life lived with purpose
          </motion.p>
        </motion.div>
      </section>

      {/* Gallery Introduction */}
      <section className="py-16 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-300 leading-relaxed font-light">
              Each photograph is a window into a soul that burned bright for justice. 
              These images capture not just moments, but the essence of courage itself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Memory Gallery Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {memoryArchive.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="relative aspect-square overflow-hidden rounded-lg memory-blur">
                  {/* Era Badge */}
                  <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-yellow-600 text-xs font-medium tracking-wider">
                      {memory.era}
                    </span>
                  </div>

                  <Image
                    src={memory.src}
                    alt={memory.alt}
                    fill
                    className="object-cover transition-all duration-1000 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  
                  {/* Fallback */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                    <Camera className="w-12 h-12 text-gray-400" />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <p className="text-white text-sm font-medium mb-2 leading-tight">
                          {memory.caption}
                        </p>
                        <p className="text-yellow-600 text-xs italic font-light">
                          {memory.poeticCaption}
                        </p>
                      </motion.div>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r from-yellow-400 to-orange-400 blur-xl"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-5xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                onClick={closeLightbox}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 z-10 p-3 bg-black/70 rounded-full text-white hover:bg-black/90 transition-colors backdrop-blur-sm"
              >
                <X className="w-6 h-6" />
              </motion.button>

              {/* Navigation Buttons */}
              <motion.button
                onClick={prevImage}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-black/70 rounded-full text-white hover:bg-black/90 transition-all duration-300 backdrop-blur-sm"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              
              <motion.button
                onClick={nextImage}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-black/70 rounded-full text-white hover:bg-black/90 transition-all duration-300 backdrop-blur-sm"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>

              {/* Image */}
              <div className="relative w-full h-96 md:h-[70vh] mb-8">
                <Image
                  src={memoryArchive[selectedImage].src}
                  alt={memoryArchive[selectedImage].alt}
                  fill
                  className="object-contain rounded-lg"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {/* Fallback */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center rounded-lg">
                  <Camera className="w-16 h-16 text-gray-400" />
                </div>
              </div>

              {/* Caption */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center max-w-2xl mx-auto"
              >
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6 border border-gray-700/50">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Heart className="w-4 h-4 text-red-400" />
                    <span className="text-yellow-600 text-sm font-medium tracking-wider">
                      {memoryArchive[selectedImage].era}
                    </span>
                  </div>
                  
                  <h3 className="text-white text-xl font-semibold mb-3 leading-tight">
                    {memoryArchive[selectedImage].caption}
                  </h3>
                  
                  <p className="text-yellow-600 italic text-lg font-light mb-4">
                    "{memoryArchive[selectedImage].poeticCaption}"
                  </p>
                  
                  <p className="text-gray-400 text-sm">
                    {selectedImage + 1} of {memoryArchive.length}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Closing Reflection */}
      <section className="py-32 bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="breathing"
          >
            <Camera className="w-12 h-12 mx-auto mb-8 text-yellow-600 opacity-60" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 cinematic-text">
              Beyond the Frame
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed font-light">
              These photographs capture moments, but his spirit transcends time. 
              In every image, we see not just a man, but a movement. 
              Not just a life, but a legacy that continues to inspire.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}