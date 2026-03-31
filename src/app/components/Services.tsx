import React from 'react';
import { motion } from 'motion/react';
import { Camera, Video, Sparkles, Image } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20"
    >
      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors"
      >
        <div className="text-primary">
          {icon}
        </div>
      </motion.div>

      {/* Title */}
      <h3 
        className="text-2xl mb-4 text-foreground"
        style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
      >
        {title}
      </h3>

      {/* Description */}
      <p 
        className="text-muted-foreground mb-6 leading-relaxed"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {description}
      </p>

      {/* Link */}
      <a
        href="#contact"
        className="inline-flex items-center text-primary hover:text-secondary transition-colors group-hover:gap-2 gap-1"
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
      >
        Batafsil
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </a>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

export const Services: React.FC = () => {
  const services = [
    {
      icon: <Camera className="w-8 h-8" />,
      title: "To'y Fotografiyasi",
      description: "Professional to'y fotosessiyasi, nikoh marosimi va uylanish bayramlari uchun yuqori sifatli foto xizmatlar. Har bir muhim lahza abadiy esda qoladi.",
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Video Suratga Olish",
      description: "Kinematografik to'y filmlari, dron yordamida aerial suratga olish va professional montaj. Sizning hikoyangiz eng go'zal tarzda tasvirlanadi.",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Tadbir va Marosimlar",
      description: "Yubiley bayramlari, tug'ilgan kunlar, korporativ tadbirlar, nishonlar va boshqa maxsus voqealar uchun to'liq xizmat paketi.",
    },
    {
      icon: <Image className="w-8 h-8" />,
      title: "Studio Xizmatlari",
      description: "Professional studiyada individual va oilaviy portretlar, biznes portretlari va maxsus suratga olish sessiyalari.",
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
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
            Xizmatlar
          </div>
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
          >
            Bizning xizmatlar
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Professional foto va video xizmatlarning to'liq spektri — hayotingizdagi eng muhim lahzalar uchun
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
