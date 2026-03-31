import React from 'react';
import { motion } from 'motion/react';
import { Phone, FileText, Camera, Gift } from 'lucide-react';

interface ProcessStepProps {
  icon: React.ReactNode;
  step: string;
  title: string;
  description: string;
  index: number;
  isLast?: boolean;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ icon, step, title, description, index, isLast }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="relative z-10 w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mb-4 shadow-lg shadow-primary/30"
      >
        <div className="text-primary-foreground">
          {icon}
        </div>
        {/* Step number badge */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-card border-2 border-primary rounded-full flex items-center justify-center">
          <span className="text-primary text-sm" style={{ fontWeight: 600 }}>
            {step}
          </span>
        </div>
      </motion.div>

      {/* Connecting line */}
      {!isLast && (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
          className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-secondary origin-left"
          style={{ transform: 'translateX(50%)' }}
        />
      )}

      {/* Content */}
      <h3 
        className="text-xl mb-2 text-foreground"
        style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
      >
        {title}
      </h3>
      <p 
        className="text-muted-foreground max-w-xs"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {description}
      </p>
    </motion.div>
  );
};

export const Process: React.FC = () => {
  const steps = [
    {
      icon: <Phone className="w-10 h-10" />,
      step: '1',
      title: 'Murojaat',
      description: 'Siz biz bilan telefon yoki ijtimoiy tarmoqlar orqali bog\'lanasiz',
    },
    {
      icon: <FileText className="w-10 h-10" />,
      step: '2',
      title: 'Kelishuv',
      description: 'Sana, joy va xizmat turini tanlashda yordam beramiz va shartnoma tuzamiz',
    },
    {
      icon: <Camera className="w-10 h-10" />,
      step: '3',
      title: 'Suratga olish',
      description: 'Professional jamoamiz sizning tadbiringizni eng yaxshi tarzda yozib oladi',
    },
    {
      icon: <Gift className="w-10 h-10" />,
      step: '4',
      title: 'Topshiriq',
      description: 'Tayyor foto va video materiallarni professional montaj qilingan holda yetkazib beramiz',
    },
  ];

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm mb-4">
            Jarayon
          </div>
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
          >
            Qanday ishlaymiz?
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Oddiy va tushunarli 4 bosqichda — buyurtmadan tayyor natijagacha
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              icon={step.icon}
              step={step.step}
              title={step.title}
              description={step.description}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p 
            className="text-muted-foreground mb-6"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Birinchi qadamni boshing va eng muhim lahzalaringizni abadiylashtiring
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:shadow-xl hover:shadow-primary/50 transition-all duration-300"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Hozir bog'laning
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
