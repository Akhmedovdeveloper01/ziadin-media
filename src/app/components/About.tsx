import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface StatProps {
  value: number;
  label: string;
  suffix?: string;
}

const StatCounter: React.FC<StatProps> = ({ value, label, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="text-4xl sm:text-5xl font-bold text-primary mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
        {count}{suffix}
      </div>
      <div className="text-sm sm:text-base text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
        {label}
      </div>
    </motion.div>
  );
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-2xl overflow-hidden group"
          >
            <img
              src="../../../../public/image/wedding-2.jpg"
              alt="Ziadin Media photographer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm mb-4">
              Biz haqimizda
            </div>

            <h2
              className="text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
            >
              Sizning eng go'zal lahzalaringiz — bizning san'atimiz
            </h2>

            <p
              className="text-lg text-muted-foreground leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Ziadin Media — Samarqand viloyatida joylashgan professional foto va video studiya.
              Biz har bir to'y, marosim va tadbirni noyob san'at asariga aylantiramiz.
              8 yillik tajribamiz davomida 1200 dan ortiq oilalarning eng qimmatli lahzalarini
              abadiylashtirdik va ko'plab mukofotlarga sazovor bo'ldik.
            </p>

            <p
              className="text-lg text-muted-foreground leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Bizning jamoamiz zamonaviy texnologiyalar va ijodiy yondashuvni birlashtirgan holda,
              sizning hayotingizdagi eng muhim voqealarni professional darajada tasvirga oladi.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-border">
              <StatCounter value={500} label="To'y" suffix="+" />
              <StatCounter value={1200} label="Mijoz" suffix="+" />
              <StatCounter value={8} label="Yil tajriba" suffix="+" />
              <StatCounter value={50} label="Mukofot" suffix="+" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
