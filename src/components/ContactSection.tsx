import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Star, Leaf, MapPin, Phone } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  // Floating particles data
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2
  }));

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-pink-soft via-white to-green-soft relative overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay,
            }}
          >
            {particle.id % 3 === 0 ? (
              <Star className="w-full h-full text-pink-soft" />
            ) : particle.id % 3 === 1 ? (
              <Leaf className="w-full h-full text-green-soft" />
            ) : (
              <div className="w-full h-full bg-purple-gray rounded-full opacity-60" />
            )}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-800 mb-4">
            Let's Connect 🌸
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Saya senang mendengar dari Anda! Mari berbagi cerita atau berdiskusi tentang hal-hal menarik.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glassmorphism rounded-2xl p-8">
              <h3 className="text-2xl font-playfair font-semibold text-gray-800 mb-6">
                Get In Touch
              </h3>
              
              <div className="space-y-6">
                <motion.div
                  className="flex items-center space-x-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-soft to-purple-gray rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Email</p>
                    <p className="text-gray-600">putri.safara@example.com</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center space-x-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-green-soft to-green-600 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Lokasi</p>
                    <p className="text-gray-600">SMKN 1 LIWA, Lampung Barat</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center space-x-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-gray to-pink-soft rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">🏫</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Sekolah</p>
                    <p className="text-gray-600">SMKN 1 LIWA</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center space-x-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-soft to-green-soft rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">👑</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Posisi</p>
                    <p className="text-gray-600">Bendahara Umum OSIS</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Decorative Quote */}
            <motion.div
              className="glassmorphism rounded-2xl p-6 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p className="text-lg italic text-gray-600 mb-2">
                "Ketenangan gunung, kecerdasan dari buku, dan keanggunan dalam setiap langkah."
              </p>
              <div className="w-16 h-1 bg-gradient-to-r from-pink-soft to-green-soft mx-auto rounded-full"></div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glassmorphism rounded-2xl p-8 space-y-6">
              <h3 className="text-2xl font-playfair font-semibold text-gray-800 mb-6">
                Send Message
              </h3>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <motion.input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-soft focus:border-transparent transition-all duration-300"
                  placeholder="Your name"
                  whileFocus={{ scale: 1.02 }}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-soft focus:border-transparent transition-all duration-300"
                  placeholder="your.email@example.com"
                  whileFocus={{ scale: 1.02 }}
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <motion.textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-soft focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Your message..."
                  whileFocus={{ scale: 1.02 }}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-soft to-green-soft text-white font-poppins font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 10px 30px rgba(248, 200, 220, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

