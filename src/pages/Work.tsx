import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expand, X } from 'lucide-react';
import { cn } from '../lib/utils';

const PORTFOLIO_ITEMS = [
  { id: 1, category: 'Pavers', title: 'Custom Patio', image: 'https://i.ibb.co/JwXG2pR2/617614436-18052771385693927-8150786108684742883-n.jpg' },
  { id: 2, category: 'Retaining Walls', title: 'Garden Wall', image: 'https://i.ibb.co/Hft73vdL/617960110-18052771397693927-8249973095041906574-n.jpg' },
  { id: 3, category: 'Concrete', title: 'Driveway Work', image: 'https://i.ibb.co/PvNyQ78s/617359919-18052771415693927-7098306520320683442-n.jpg' },
  { id: 4, category: 'Irrigation', title: 'System Install', image: 'https://i.ibb.co/PGFLhGBR/618078039-18052771451693927-1720423855404038085-n.jpg' },
  { id: 5, category: 'Outdoor Lighting', title: 'Landscape Glow', image: 'https://i.ibb.co/r2pfPykx/618066367-18052771442693927-5456964322656242944-n.jpg' },
  { id: 6, category: 'Pavers', title: 'Walkway Install', image: 'https://i.ibb.co/cSp5zd3s/617519807-18052771460693927-6453514916430342536-n.jpg' },
];

export function Work() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="w-full min-h-screen bg-stone-light pb-24">
      {/* Page Header */}
      <section className="bg-charcoal py-24 px-6 text-center">
        <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Portfolio</span>
        <h1 className="text-4xl md:text-5xl font-heading font-light italic text-white mb-4">Best Of Our Work</h1>
        <p className="text-stone-300 max-w-2xl mx-auto mb-8 text-lg font-light">
          Explore some of our completed outdoor transformations and construction projects in Woodstock and beyond.
        </p>
        <div className="w-16 h-[2px] bg-gold mx-auto" />
      </section>

      {/* Filter Tabs */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Masonry Image Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {PORTFOLIO_ITEMS.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative group rounded-none overflow-hidden bg-white shadow-sm hover:shadow-2xl aspect-[4/3] cursor-pointer"
                  onClick={() => setSelectedImage(item.image)}
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6">
                    <Expand className="w-8 h-8 mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100 text-gold" />
                    <h3 className="text-2xl font-heading font-light italic text-center">{item.title}</h3>
                    <p className="text-stone-300 text-[10px] tracking-[0.2em] uppercase mt-2 font-bold">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Image Viewer */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 md:p-12 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-gold transition-colors">
              <X className="w-8 h-8" />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage} 
              alt="Project View" 
              className="max-w-full max-h-[90vh] object-contain shadow-2xl rounded-sm cursor-default"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
