import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Award, Camera } from 'lucide-react';

const PortfolioSection: React.FC = () => {
  const portfolioItems = [
    {
      id: 1,
      title: 'Kegiatan OSIS',
      description: 'Berbagai aktivitas organisasi sebagai Bendahara Umum OSIS SMKN 1 LIWA',
      icon: Users,
      color: 'from-pink-soft to-purple-gray',
      bgColor: 'bg-pink-50',
      items: [
        'Rapat Koordinasi OSIS',
        'Pengelolaan Keuangan Organisasi',
        'Event Sekolah',
        'Program Kerja OSIS'
      ]
    },
    {
      id: 2,
      title: 'Kegiatan Sekolah',
      description: 'Partisipasi aktif dalam berbagai kegiatan sekolah',
      icon: Calendar,
      color: 'from-green-soft to-green-600',
      bgColor: 'bg-green-50',
      items: [
        'Upacara Bendera',
        'Kegiatan Ekstrakurikuler',
        'Seminar & Workshop',
        'Acara Perpisahan'
      ]
    },
    {
      id: 3,
      title: 'Prestasi & Pencapaian',
      description: 'Berbagai prestasi yang telah diraih selama masa sekolah',
      icon: Award,
      color: 'from-purple-gray to-pink-soft',
      bgColor: 'bg-purple-50',
      items: [
        'Bendahara Umum OSIS',
        'Siswi Berprestasi',
        'Partisipasi Aktif',
        'Kepemimpinan Organisasi'
      ]
    },
    {
      id: 4,
      title: 'Galeri Foto',
      description: 'Momen-momen berharga selama kegiatan sekolah dan organisasi',
      icon: Camera,
      color: 'from-pink-soft to-green-soft',
      bgColor: 'bg-gradient-to-br from-pink-50 to-green-50',
      items: [
        'Foto Kegiatan OSIS',
        'Momen Sekolah',
        'Acara Organisasi',
        'Kenangan Bersama Teman'
      ]
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-soft rounded-full blur-2xl"></div>
        <div className="absolute top-32 right-16 w-24 h-24 bg-green-soft rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-purple-gray rounded-full blur-2xl"></div>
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
            My Portfolio
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kumpulan kegiatan, prestasi, dan momen berharga selama masa sekolah
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <motion.div
                className={`${item.bgColor} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 glassmorphism h-full`}
                whileHover={{ 
                  scale: 1.05,
                  y: -10
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Icon */}
                <motion.div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${item.color} mb-4`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon className="w-6 h-6 text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-playfair font-semibold text-gray-800 mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Items List */}
                <ul className="space-y-2">
                  {item.items.map((listItem, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      className="text-sm text-gray-500 flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: itemIndex * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-1.5 h-1.5 bg-pink-soft rounded-full mr-2"></div>
                      {listItem}
                    </motion.li>
                  ))}
                </ul>

                {/* Decorative Element */}
                <motion.div
                  className="mt-4 w-full h-1 bg-gradient-to-r from-pink-soft to-green-soft rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            className="inline-block glassmorphism rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-playfair font-semibold text-gray-800 mb-4">
              Ingin Melihat Lebih Banyak?
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Hubungi saya untuk melihat dokumentasi lengkap kegiatan dan prestasi
            </p>
            <motion.button
              className="px-6 py-3 bg-gradient-to-r from-pink-soft to-green-soft text-white font-poppins font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(248, 200, 220, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Hubungi Saya
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;

