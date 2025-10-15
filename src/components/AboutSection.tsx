import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Mountain } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {/* Background Wave */}
      <div className="absolute top-0 left-0 w-full h-32">
        <svg
          viewBox="0 0 1200 120"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
            fill="#F8C8DC"
            opacity="0.1"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-800 mb-6">
              About Me
            </h2>
            
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                Saya adalah siswi yang aktif dan bertanggung jawab sebagai{' '}
                <span className="font-semibold text-pink-soft">Bendahara Umum OSIS SMKN 1 LIWA</span>.
                Di luar kegiatan organisasi, saya menyukai ketenangan alam dan membaca buku sebagai sumber inspirasi dan pembelajaran.
              </p>
              
              <p>
                Sebagai seorang yang menghargai keseimbangan antara tanggung jawab dan ketenangan pribadi, 
                saya menemukan kedamaian dalam keheningan gunung dan kebijaksanaan dari setiap halaman buku yang saya baca.
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="flex items-center space-x-4 pt-6">
              <motion.div
                className="flex items-center space-x-2 text-green-soft"
                whileHover={{ scale: 1.05 }}
              >
                <Mountain className="w-6 h-6" />
                <span className="font-medium">Nature Lover</span>
              </motion.div>
              
              <motion.div
                className="flex items-center space-x-2 text-purple-gray"
                whileHover={{ scale: 1.05 }}
              >
                <BookOpen className="w-6 h-6" />
                <span className="font-medium">Book Enthusiast</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Book Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Book Base */}
              <motion.div
                className="w-80 h-96 bg-gradient-to-br from-purple-gray to-pink-soft rounded-lg shadow-2xl"
                animate={{ 
                  rotateY: [0, 5, 0],
                  rotateX: [0, 2, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                {/* Book Pages */}
                <div className="absolute inset-4 bg-white rounded-md shadow-inner">
                  <div className="p-6 h-full">
                    {/* Page Content */}
                    <div className="space-y-3">
                      <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-2 bg-gray-300 rounded w-full"></div>
                      <div className="h-2 bg-gray-300 rounded w-5/6"></div>
                      <div className="h-2 bg-gray-300 rounded w-4/5"></div>
                      <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-2 bg-gray-300 rounded w-full"></div>
                      <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                    </div>
                    
                    {/* Floating Text */}
                    <motion.div
                      className="absolute top-4 right-4 text-xs text-gray-500"
                      animate={{ 
                        opacity: [0.5, 1, 0.5],
                        y: [0, -5, 0]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                    >
                      "Knowledge is power"
                    </motion.div>
                  </div>
                </div>

                {/* Bookmark */}
                <motion.div
                  className="absolute top-0 right-8 w-1 h-16 bg-pink-soft"
                  animate={{ 
                    y: [0, -5, 0],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                />
              </motion.div>

              {/* Floating Particles */}
              <motion.div
                className="absolute -top-4 -right-4 w-3 h-3 bg-pink-soft rounded-full"
                animate={{ 
                  y: [0, -20, 0],
                  opacity: [0.3, 1, 0.3]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
              
              <motion.div
                className="absolute -bottom-4 -left-4 w-2 h-2 bg-green-soft rounded-full"
                animate={{ 
                  y: [0, -15, 0],
                  opacity: [0.4, 1, 0.4]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

