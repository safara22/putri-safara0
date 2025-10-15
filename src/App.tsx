import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import HobbySection from './components/HobbySection';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 glassmorphism"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              className="text-2xl font-playfair font-bold gradient-text"
              whileHover={{ scale: 1.05 }}
            >
              Putri Safara
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              {['About', 'Hobbies', 'Portfolio', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-pink-soft transition-colors duration-300 font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <HobbySection />
        <PortfolioSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <motion.footer
        className="bg-gradient-to-r from-pink-soft via-white to-green-soft py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="text-2xl font-playfair font-bold gradient-text mb-4"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Putri Safara
          </motion.div>
          
          <p className="text-gray-600 mb-6">
            Bendahara Umum OSIS SMKN 1 LIWA Tahun 2024/2025
          </p>
          
          <div className="flex justify-center space-x-6 mb-6">
            {['🌸', '📚', '🏔️'].map((emoji, index) => (
              <motion.span
                key={index}
                className="text-2xl"
                animate={{ 
                  y: [0, -5, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>
          
          <div className="w-24 h-1 bg-gradient-to-r from-pink-soft to-green-soft mx-auto rounded-full mb-4"></div>
          
          <p className="text-sm text-gray-500">
            © 2024 Putri Safara. Made with ❤️ and lots of ☕
          </p>
        </div>
      </motion.footer>
    </div>
  );
};

export default App;

