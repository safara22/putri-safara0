import React from 'react';
import { motion } from 'framer-motion';
import { Mountain, BookOpen } from 'lucide-react';

const HobbySection: React.FC = () => {
  const hobbies = [
    {
      id: 1,
      title: 'Exploring Mountains',
      description: 'Gunung mengajarkan ketenangan, keseimbangan, dan keteguhan.',
      icon: Mountain,
      color: 'from-green-soft to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-soft',
      illustration: (
        <div className="relative w-full h-48 flex items-end justify-center">
          {/* Mountain Silhouette */}
          <svg
            viewBox="0 0 200 100"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,80 L50,40 L100,60 L150,20 L200,50 L200,100 L0,100 Z"
              fill="url(#mountainGradient)"
            />
            <path
              d="M0,90 L30,60 L70,75 L120,45 L200,70 L200,100 L0,100 Z"
              fill="url(#mountainGradient2)"
            />
            <defs>
              <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6B8E72" />
                <stop offset="100%" stopColor="#4A6B4F" />
              </linearGradient>
              <linearGradient id="mountainGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8FA68F" />
                <stop offset="100%" stopColor="#6B8E72" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Floating Elements */}
          <motion.div
            className="absolute top-4 left-8 w-2 h-2 bg-white rounded-full opacity-60"
            animate={{ 
              y: [0, -10, 0],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
          <motion.div
            className="absolute top-8 right-12 w-1 h-1 bg-white rounded-full opacity-40"
            animate={{ 
              y: [0, -8, 0],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ 
              duration: 2.5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 0.5
            }}
          />
        </div>
      )
    },
    {
      id: 2,
      title: 'Reading Books',
      description: 'Buku membuka pintu dunia yang tak terbatas.',
      icon: BookOpen,
      color: 'from-purple-gray to-purple-400',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-gray',
      illustration: (
        <div className="relative w-full h-48 flex items-center justify-center">
          {/* Book Stack */}
          <div className="relative">
            {/* Book 1 */}
            <motion.div
              className="w-24 h-32 bg-gradient-to-br from-purple-gray to-pink-soft rounded-md shadow-lg"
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
              <div className="p-3 h-full">
                <div className="space-y-1">
                  <div className="h-1 bg-white rounded w-3/4 opacity-60"></div>
                  <div className="h-1 bg-white rounded w-full opacity-60"></div>
                  <div className="h-1 bg-white rounded w-5/6 opacity-60"></div>
                  <div className="h-1 bg-white rounded w-2/3 opacity-60"></div>
                </div>
              </div>
            </motion.div>
            
            {/* Book 2 */}
            <motion.div
              className="absolute -top-2 -right-2 w-20 h-28 bg-gradient-to-br from-pink-soft to-green-soft rounded-md shadow-lg"
              animate={{ 
                rotateY: [0, -3, 0],
                rotateX: [0, -1, 0]
              }}
              transition={{ 
                duration: 3.5, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              <div className="p-2 h-full">
                <div className="space-y-1">
                  <div className="h-1 bg-white rounded w-4/5 opacity-50"></div>
                  <div className="h-1 bg-white rounded w-full opacity-50"></div>
                  <div className="h-1 bg-white rounded w-3/4 opacity-50"></div>
                </div>
              </div>
            </motion.div>
            
            {/* Bookmark */}
            <motion.div
              className="absolute top-0 right-4 w-1 h-12 bg-pink-soft"
              animate={{ 
                y: [0, -3, 0],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          </div>
          
          {/* Floating Pages */}
          <motion.div
            className="absolute top-8 left-4 w-1 h-1 bg-white rounded-full opacity-60"
            animate={{ 
              y: [0, -15, 0],
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
          <motion.div
            className="absolute bottom-8 right-8 w-1 h-1 bg-pink-soft rounded-full opacity-50"
            animate={{ 
              y: [0, -12, 0],
              opacity: [0.5, 0.9, 0.5],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2.5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1
            }}
          />
        </div>
      )
    }
  ];

  return (
    <section id="hobbies" className="py-20 bg-gradient-to-br from-pink-soft via-white to-green-soft relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-pink-soft rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-green-soft rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-purple-gray rounded-full blur-2xl"></div>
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
            My Hobbies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Aktivitas yang memberikan kedamaian dan inspirasi dalam hidup saya
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <motion.div
                className={`${hobby.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 glassmorphism`}
                whileHover={{ 
                  scale: 1.02,
                  y: -5
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Icon */}
                <motion.div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${hobby.color} mb-6`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <hobby.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-playfair font-semibold text-gray-800 mb-4">
                  {hobby.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {hobby.description}
                </p>

                {/* Illustration */}
                <div className="relative overflow-hidden rounded-lg">
                  {hobby.illustration}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HobbySection;

