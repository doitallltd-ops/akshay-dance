import React from 'react';
import { motion } from 'motion/react';
import { Play, Image as ImageIcon, Heart } from 'lucide-react';

const galleryItems = [
  { id: 1, type: 'image', url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800', title: 'Annual Showcase 2023' },
  { id: 2, type: 'image', url: 'https://images.unsplash.com/photo-1516475429286-465d815a0df7?auto=format&fit=crop&q=80&w=800', title: 'Bollywood Workshop' },
  { id: 3, type: 'video', url: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&q=80&w=800', title: 'Hip Hop Battle' },
  { id: 4, type: 'image', url: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&q=80&w=800', title: 'Contemporary Practice' },
  { id: 5, type: 'image', url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=800', title: 'Kids Batch' },
  { id: 6, type: 'video', url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800', title: 'Kathak Recital' },
];

const successStories = [
  {
    name: 'Sanya Malhotra',
    achievement: 'Selected for National Dance Championship',
    story: 'Sanya joined us as a beginner and within 3 years, she has become one of our lead performers, winning multiple inter-city competitions.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Ishaan Khatter',
    achievement: 'Professional Choreographer at XYZ Studio',
    story: 'Starting his journey at Akshay Dance Academy, Ishaan is now a professional choreographer working in the Indian film industry.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
  }
];

export const Gallery = () => {
  return (
    <div className="pt-20">
      <section className="py-24 bg-gray-50 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            Our <span className="text-brand-primary">Gallery</span>
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Capturing the energy, emotion, and excellence of our dancers.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer shadow-lg"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    {item.type === 'video' ? <Play size={32} fill="currentColor" /> : <ImageIcon size={32} />}
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="text-white font-bold">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Student Success Stories</h2>
            <p className="text-gray-400">Proudly celebrating the achievements of our talented alumni.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {successStories.map((story, i) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-8 bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
              >
                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 mx-auto md:mx-0">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-brand-primary mb-2">
                    <Heart size={16} fill="currentColor" />
                    <span className="text-xs font-bold uppercase tracking-widest">Alumni Spotlight</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-1">{story.name}</h3>
                  <p className="text-brand-accent text-sm font-bold mb-4">{story.achievement}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{story.story}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
