import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of possible image URLs to try
  const imageUrls = [
    "/safara.jpg",  // Foto lokal - PASTI BERHASIL
    "https://via.placeholder.com/300x300/F8C8DC/FFFFFF?text=Putri+Safara"
  ];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    
    if (currentImageIndex < imageUrls.length - 1) {
      // Try next URL
      setCurrentImageIndex(currentImageIndex + 1);
      img.src = imageUrls[currentImageIndex + 1];
    } else {
      // All URLs failed, show fallback
      img.style.display = 'none';
      img.parentElement!.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-pink-soft to-purple-gray flex items-center justify-center text-6xl text-white">🌸</div>';
    }
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mountain-bg">
      {/* Background Mountains */}
      <div className="absolute inset-0 z-0">
        <svg
          className="absolute bottom-0 w-full h-96"
          viewBox="0 0 1200 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,200 L200,120 L400,160 L600,100 L800,140 L1000,80 L1200,120 L1200,300 L0,300 Z"
            fill="url(#mountainGradient)"
            opacity="0.3"
          />
          <path
            d="M0,250 L300,180 L600,220 L900,150 L1200,190 L1200,300 L0,300 Z"
            fill="url(#mountainGradient2)"
            opacity="0.2"
          />
          <defs>
            <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6B8E72" />
              <stop offset="100%" stopColor="#E6E6FA" />
            </linearGradient>
            <linearGradient id="mountainGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8C8DC" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Clouds */}
      <div className="absolute top-20 left-0 w-32 h-16 bg-white rounded-full opacity-60 animate-cloud"></div>
      <div className="absolute top-32 right-0 w-24 h-12 bg-white rounded-full opacity-50 animate-cloud" style={{animationDelay: '2s'}}></div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          {/* Profile Photo */}
          <div className="relative inline-block mb-8">
            <motion.div
              className="w-48 h-48 rounded-full mx-auto shadow-2xl animate-glow overflow-hidden border-4 border-white"
            >
              <img 
                src={imageUrls[currentImageIndex]}
                alt="Putri Safara" 
                className="w-full h-full object-cover rounded-full"
                onError={handleImageError}
                onLoad={handleImageLoad}
                style={{ opacity: imageLoaded ? 1 : 0 }}
              />
            </motion.div>
            <motion.div
              className="absolute -inset-4 rounded-full border-2 border-pink-soft opacity-30"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Main Text */}
          <motion.h1
            className="text-5xl md:text-6xl font-playfair font-bold mb-4 gradient-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Hi, I'm Putri Safara 🌸
          </motion.h1>

          <motion.h2
            className="text-xl md:text-2xl font-poppins font-medium text-gray-700 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Bendahara Umum OSIS SMKN 1 LIWA Tahun 2024/2025
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl font-poppins text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            A calm soul who finds peace in mountains and books.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-pink-soft to-green-soft text-white font-poppins font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(248, 200, 220, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore My Story
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;