import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Youtube, Send, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h3 
              className="text-2xl text-primary mb-4"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
            >
              ZIADIN MEDIA
            </h3>
            <p 
              className="text-muted-foreground mb-4 italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Har bir lahzani abadiylashtiring
            </p>
            <div className="flex gap-3">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://t.me/ziadinmedia"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 
              className="text-lg mb-4 text-foreground"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
            >
              Tezkor havolalar
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Bosh sahifa', href: '#home' },
                { label: 'Biz haqimizda', href: '#about' },
                { label: 'Xizmatlar', href: '#services' },
                { label: 'Portfolio', href: '#portfolio' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 
              className="text-lg mb-4 text-foreground"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
            >
              Xizmatlar
            </h4>
            <ul className="space-y-2">
              {[
                "To'y fotografiyasi",
                'Video suratga olish',
                'Tadbir va marosimlar',
                'Studio xizmatlari',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#services');
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 
              className="text-lg mb-4 text-foreground"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
            >
              Aloqa
            </h4>
            <ul className="space-y-2">
              <li className="text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                Samarqand viloyati<br />
                Paxtachi tumani, Ziadin
              </li>
              <li>
                <a 
                  href="tel:+998901234567"
                  className="text-primary hover:text-secondary transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  +998 90 123 45 67
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@ziadinmedia.uz"
                  className="text-primary hover:text-secondary transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  info@ziadinmedia.uz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p 
            className="text-muted-foreground text-sm text-center md:text-left"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            © 2025 Ziadin Media. Barcha huquqlar himoyalangan.
          </p>
          
          {/* Back to Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-primary/50 transition-all"
            aria-label="Yuqoriga"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};
