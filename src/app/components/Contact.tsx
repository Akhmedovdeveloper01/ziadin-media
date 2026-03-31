import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Facebook, Youtube, Send } from 'lucide-react';
import { toast } from 'sonner';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Xabaringiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.', {
      duration: 5000,
    });
    setFormData({
      name: '',
      phone: '',
      service: '',
      date: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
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
            Aloqa
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
          >
            Biz bilan bog'laning
          </h2>
          <p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Savollaringiz bormi? Qo'ng'iroq qiling yoki xabar qoldiring — biz doimo yordam berishga tayyormiz
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm mb-2 text-foreground"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                >
                  Ism *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all text-foreground"
                  placeholder="Ismingizni kiriting"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm mb-2 text-foreground"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                >
                  Telefon *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all text-foreground"
                  placeholder="+998 XX XXX XX XX"
                />
              </div>

              {/* Service Type */}
              <div>
                <label
                  htmlFor="service"
                  className="block text-sm mb-2 text-foreground"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                >
                  Xizmat turi *
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all text-foreground"
                >
                  <option value="">Tanlang</option>
                  <option value="wedding">To'y fotografiyasi</option>
                  <option value="video">Video suratga olish</option>
                  <option value="event">Tadbir va marosimlar</option>
                  <option value="studio">Studio xizmatlari</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor="date"
                  className="block text-sm mb-2 text-foreground"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                >
                  Sana
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all text-foreground"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm mb-2 text-foreground"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                >
                  Xabar
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none text-foreground"
                  placeholder="Qo'shimcha ma'lumot yozing..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
              >
                <Send className="w-5 h-5" />
                Yuborish
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3
                    className="text-lg mb-2 text-foreground"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
                  >
                    Manzil
                  </h3>
                  <p
                    className="text-muted-foreground"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Samarqand viloyati<br />
                    Paxtachi tumani, Ziadin
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3
                    className="text-lg mb-2 text-foreground"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
                  >
                    Telefon
                  </h3>
                  <a
                    href="tel:+998901234567"
                    className="text-primary hover:text-secondary transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    +998 90 123 45 67
                  </a>
                  <br />
                  <a
                    href="tel:+998901234568"
                    className="text-primary hover:text-secondary transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    +998 90 123 45 68
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-card rounded-2xl p-6 border border-border">
              <h3
                className="text-lg mb-4 text-foreground"
                style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
              >
                Ijtimoiy tarmoqlar
              </h3>
              <div className="flex gap-4">
                <motion.a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                  aria-label="YouTube"
                >
                  <Youtube className="w-6 h-6" />
                </motion.a>
              </div>
            </div>

            {/* Map */}
            <div className="bg-card rounded-2xl overflow-hidden border border-border h-[300px]">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.008548669601!2d65.66112509999999!3d40.0287492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f51e538107cfacf%3A0x1e78472a4d4774bc!2z0JzQsNC00LDQvdC40Y_RgiDQsdGD0LvQuNC80Lg!5e1!3m2!1sru!2s!4v1774945180131!5m2!1sru!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.2) contrast(1.2)' }}
                allowFullScreen
                loading="lazy"
                title="Ziadin Media Location"></iframe>

              {/* <iframe
                src="https://maps.app.goo.gl/pdbwCi8Y3LrGpPgb6"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.2) contrast(1.2)' }}
                allowFullScreen
                loading="lazy"
                title="Ziadin Media Location"
              /> */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
