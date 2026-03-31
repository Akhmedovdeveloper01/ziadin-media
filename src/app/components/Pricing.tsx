import React from 'react';
import { motion } from 'motion/react';
import { Check, Star } from 'lucide-react';

interface PricingCardProps {
  name: string;
  price: string;
  features: string[];
  highlighted?: boolean;
  index: number;
}

const PricingCard: React.FC<PricingCardProps> = ({ name, price, features, highlighted, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -10, scale: highlighted ? 1.02 : 1 }}
      className={`relative bg-card rounded-2xl p-8 border transition-all duration-300 ${
        highlighted 
          ? 'border-primary shadow-2xl shadow-primary/30 scale-105' 
          : 'border-border hover:border-primary/50 hover:shadow-xl'
      }`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground rounded-full flex items-center gap-1 text-sm">
          <Star className="w-4 h-4 fill-current" />
          <span>Mashhur</span>
        </div>
      )}

      {/* Package Name */}
      <h3 
        className="text-2xl mb-2 text-foreground"
        style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
      >
        {name}
      </h3>

      {/* Price */}
      <div className="mb-6">
        <span 
          className="text-4xl text-primary"
          style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
        >
          {price}
        </span>
      </div>

      {/* Features List */}
      <ul className="space-y-4 mb-8">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
              <Check className="w-3 h-3 text-primary" />
            </div>
            <span 
              className="text-foreground/80"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={`block w-full py-3 rounded-lg text-center transition-all duration-300 ${
          highlighted
            ? 'bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50'
            : 'bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground'
        }`}
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
      >
        Tanlash
      </motion.a>

      {/* Decorative corner */}
      {highlighted && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
      )}
    </motion.div>
  );
};

export const Pricing: React.FC = () => {
  const packages = [
    {
      name: 'Standart',
      price: 'Kelishilgan',
      features: [
        'Professional fotograf xizmati',
        '6 soatgacha ishlov',
        '300+ raqamli fotosurat',
        'Onlayn galeriya',
        'Asosiy montaj va retuš',
        'USB flashkada yetkaziladi',
      ],
    },
    {
      name: 'Premium',
      price: 'Kelishilgan',
      highlighted: true,
      features: [
        'Fotograf va videograf xizmati',
        '10 soatgacha ishlov',
        '500+ raqamli fotosurat',
        '5-7 daqiqalik highlight video',
        'Professional montaj va retuš',
        'Onlayn va oflayn galeriya',
        'USB va DVD da yetkazish',
        'Love story fotosessiya',
      ],
    },
    {
      name: 'Exclusive',
      price: 'Kelishilgan',
      features: [
        'Premium paketning barcha imkoniyatlari',
        '12+ soat ishlov',
        '800+ raqamli fotosurat',
        'Dron yordamida aerial suratga olish',
        '15-20 daqiqalik to\'liq film',
        'Premium fotokitob (30x30 sm)',
        'Barcha xom materiallar',
        '2 ta fotograf + 2 ta videograf',
        'Maxsus dekorativ quti',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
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
            Narxlar
          </div>
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
          >
            Narx rejalari
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Har xil byudjet va ehtiyojlar uchun moslashtirilgan paketlar
          </p>
          <p 
            className="text-sm text-primary"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
          >
            * Aniq narx uchun bizga murojaat qiling
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <PricingCard
              key={index}
              name={pkg.name}
              price={pkg.price}
              features={pkg.features}
              highlighted={pkg.highlighted}
              index={index}
            />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center bg-muted/50 rounded-2xl p-8 border border-border"
        >
          <h3 
            className="text-2xl mb-4 text-foreground"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
          >
            Maxsus takliflar
          </h3>
          <p 
            className="text-muted-foreground mb-6"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Sizning ehtiyojlaringizga mos ravishda individual paket tayyorlashimiz mumkin. 
            Qo'shimcha xizmatlar: fotokitoblar, ramkalar, kanvas bosma, qo'shimcha fotosessiyalar va boshqalar.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-xl hover:shadow-primary/50 transition-all duration-300"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Konsultatsiya olish
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
