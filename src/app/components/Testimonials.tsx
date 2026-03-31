import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  event: string;
  text: string;
  rating: number;
}

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Kamola va Javohir",
      event: "To'y marosimi",
      text: "Ziadin Media bizning to'yimizni chinakam sehrli qildi! Har bir lahza professional darajada yozib olindi. Fotolar va videolar juda chiroyli chiqdi, oilamiz juda mamnun!",
      rating: 5,
    },
    {
      id: 2,
      name: "Dilnoza Karimova",
      event: "60 yillik yubiley",
      text: "Professional yondashuv va samimiy munosabat uchun katta rahmat! Onaning yubileyini ajoyib tarzda tasvirga oldilar. Barcha mehmonlar suratlarni ko'rib hayron bo'lishdi.",
      rating: 5,
    },
    {
      id: 3,
      name: "Sherzod Toshmatov",
      event: "Korporativ tadbir",
      text: "Kompaniyamizning yillik tadbirini Ziadin Media ga ishonib topshirdik va xafa bo'lmadik. Juda professional, vaqtida va sifatli ish! Albatta yana murojaat qilamiz.",
      rating: 5,
    },
    {
      id: 4,
      name: "Nilufar va Rustam",
      event: "Nishon marosimi",
      text: "Eng go'zal nishon suratlariga ega bo'ldik! Jamoaning ijodiy yondashuvi va professional malakasi ajoyib. Love story fotosessiyamiz ham shunchaki zo'r bo'ldi!",
      rating: 5,
    },
    {
      id: 5,
      name: "Sobir Ergashev",
      event: "O'g'il to'yi",
      text: "8 yil tajriba o'zini ko'rsatdi - har bir detal o'ylab ishlangan. Videomontaj chinakam kino darajasida! Do'stlarimizga tavsiya qilamiz.",
      rating: 5,
    },
  ];

  const visibleTestimonials = 3;

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < visibleTestimonials; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    return visible;
  };

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm mb-4">
            Fikrlar
          </div>
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
          >
            Mijozlarimiz fikri
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            1200+ dan ortiq mamnun mijozlar bizga ishonch bildirdilar
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Desktop View - 3 cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
            <AnimatePresence mode="popLayout">
              {getVisibleTestimonials().map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                  transition={{ duration: 0.5 }}
                  className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl relative"
                >
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 text-primary/20">
                    <Quote className="w-12 h-12 fill-current" />
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-primary fill-current" />
                    ))}
                  </div>

                  {/* Text */}
                  <p 
                    className="text-foreground/80 mb-6 leading-relaxed relative z-10"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="border-t border-border pt-4">
                    <h4 
                      className="text-lg text-foreground mb-1"
                      style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
                    >
                      {testimonial.name}
                    </h4>
                    <p 
                      className="text-sm text-muted-foreground"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {testimonial.event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mobile View - 1 card */}
          <div className="md:hidden mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-2xl p-8 border border-border relative"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-primary/20">
                  <Quote className="w-12 h-12 fill-current" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-current" />
                  ))}
                </div>

                {/* Text */}
                <p 
                  className="text-foreground/80 mb-6 leading-relaxed relative z-10"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <h4 
                    className="text-lg text-foreground mb-1"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
                  >
                    {testimonials[currentIndex].name}
                  </h4>
                  <p 
                    className="text-sm text-muted-foreground"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {testimonials[currentIndex].event}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-card border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-primary" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? 'w-8 h-2 bg-primary'
                      : 'w-2 h-2 bg-border hover:bg-primary/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-card border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-primary" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
