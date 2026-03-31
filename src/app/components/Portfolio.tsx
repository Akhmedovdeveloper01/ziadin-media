import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { X } from 'lucide-react';

interface GalleryImage {
  id: number;
  url: string;
  category: string;
  title: string;
}

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Hammasi');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [visibleCount, setVisibleCount] = useState(9);

  const images: GalleryImage[] = [
    { id: 1, url: 'https://images.unsplash.com/photo-1761574044344-394d47e1a96c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMGNlcmVtb255JTIwYnJpZGUlMjBncm9vbXxlbnwxfHx8fDE3NzQ5MDk5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080', category: "To'y", title: 'Nikoh marosimi' },
    { id: 2, url: 'https://images.unsplash.com/photo-1768900043796-5ca3c0fe760b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcm9tYW50aWMlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQ4NzgzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080', category: "To'y", title: "To'y portretlari" },
    { id: 3, url: 'https://images.unsplash.com/photo-1772945492456-8dd1ad977172?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwY2VsZWJyYXRpb24lMjBwYXJ0eXxlbnwxfHx8fDE3NzQ5NDI2MTR8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Tadbir', title: "To'y ziyofati" },
    { id: 4, url: 'https://images.unsplash.com/photo-1745580373968-45e8444861b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBkZXRhaWxzJTIwY2xvc2V1cHxlbnwxfHx8fDE3NzQ5NDI2MTV8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Marosim', title: 'Nikoh uzuklari' },
    { id: 5, url: 'https://images.unsplash.com/photo-1772404245518-b88fac824c78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBkZWNvcmF0aW9uJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NzQ5NDI2MTV8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Marosim', title: 'Dekoratsiya' },
    { id: 6, url: 'https://images.unsplash.com/photo-1728713351269-79d2e63926f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZGFuY2UlMjBmaXJzdCUyMGRhbmNlfGVufDF8fHx8MTc3NDk0MjYxN3ww&ixlib=rb-4.1.0&q=80&w=1080', category: "To'y", title: 'Birinchi raqs' },
    { id: 7, url: 'https://images.unsplash.com/photo-1727374703451-c0a912a31ae0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwb3V0ZG9vciUyMG5hdHVyZSUyMGNvdXBsZXxlbnwxfHx8fDE3NzQ5NDI2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080', category: "To'y", title: 'Ochiq havoda fotosessiya' },
    { id: 8, url: 'https://images.unsplash.com/photo-1769868628482-528d35164ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwYm91cXVldCUyMGZsb3dlcnMlMjBlbGVnYW50fGVufDF8fHx8MTc3NDg5MDQwMXww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Marosim', title: 'Guldasta' },
    { id: 9, url: 'https://images.unsplash.com/photo-1598622443054-499119043e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQ4ODU4MTR8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Tadbir', title: "Tug'ilgan kun" },
    { id: 10, url: 'https://images.unsplash.com/photo-1763739527636-d3d8cac52d6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMHByb2Zlc3Npb25hbCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3NDk0MjYxNnww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Tadbir', title: 'Korporativ tadbir' },
    { id: 11, url: 'https://images.unsplash.com/photo-1668453814676-c8093305fae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoeSUyMHN0dWRpbyUyMGxpZ2h0c3xlbnwxfHx8fDE3NzQ5NDI2MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Studio', title: 'Studio suratga olish' },
    { id: 12, url: 'https://images.unsplash.com/photo-1730175602983-d006716223cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaGVyJTIwYmVoaW5kJTIwY2FtZXJhfGVufDF8fHx8MTc3NDk0MjYxNHww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Studio', title: 'Professional jamoamiz' },
  ];

  const filters = ['Hammasi', "To'y", 'Marosim', 'Tadbir', 'Studio'];

  const filteredImages = activeFilter === 'Hammasi'
    ? images
    : images.filter(img => img.category === activeFilter);

  const displayedImages = filteredImages.slice(0, visibleCount);

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm mb-4">
            Portfolio
          </div>
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
          >
            Bizning ishlar
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Eng yaxshi ishlarimizdan namunalar — har bir tasvir o'z hikoyasiga ega
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setVisibleCount(9);
              }}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                  : 'bg-card text-foreground hover:bg-primary/10 border border-border'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Masonry Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Masonry columnsCount={3} gutter="1rem" className="mb-8">
              {displayedImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="relative group cursor-pointer overflow-hidden rounded-lg"
                  onClick={() => setSelectedImage(image)}
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <span className="text-xs px-2 py-1 bg-primary text-primary-foreground rounded-full w-fit mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-lg text-foreground" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}>
                      {image.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </Masonry>
          </motion.div>
        </AnimatePresence>

        {/* Load More Button */}
        {visibleCount < filteredImages.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <button
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-xl hover:shadow-primary/50 transition-all duration-300"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Ko'proq ko'rish
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-4 right-4 p-2 bg-card rounded-full hover:bg-primary/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-foreground" />
            </motion.button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage.url}
              alt={selectedImage.title}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
