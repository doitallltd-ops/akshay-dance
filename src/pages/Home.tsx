import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Play, Star, Users, Trophy, ArrowRight } from 'lucide-react';

const stats = [
  { label: 'Active Students', value: '500+', icon: Users },
  { label: 'Years Experience', value: '12+', icon: Star },
  { label: 'Awards Won', value: '50+', icon: Trophy },
  { label: 'Dance Styles', value: '10+', icon: Play },
];

export const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=2000"
            alt="Dance Performance"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/20 border border-brand-primary/30 text-brand-primary text-sm font-bold mb-6">
              5-Star Rated Dance Academy in Mumbai
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Express Yourself Through <span className="text-brand-primary italic">Movement</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              Join Akshay Dance Academy and discover the joy of dance. From Bollywood to Classical, we offer world-class training for all skill levels.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/booking"
                className="px-8 py-4 bg-brand-primary text-white rounded-full font-bold text-center hover:bg-brand-primary/90 transition-all shadow-xl shadow-brand-primary/30 flex items-center justify-center gap-2"
              >
                Book a Trial Class <ArrowRight size={20} />
              </Link>
              <Link
                to="/classes"
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-center hover:bg-white/20 transition-all"
              >
                Explore Classes
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview / Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary mb-4">
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-gray-900">
                Where Passion Meets <span className="text-brand-primary">Professionalism</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded by Akshay, our academy has been a cornerstone of the Sion dance community for over a decade. We believe that dance is more than just steps; it's a way of life.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our unique teaching methodology focuses on technical excellence while nurturing the creative spirit of every student, whether they are 5 or 50.
              </p>
              <Link to="/about" className="text-brand-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Learn more about our story <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=1200"
                  alt="Academy Students"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-brand-secondary text-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                <p className="text-lg font-serif italic mb-2">"The best decision I made for my daughter. She's found her confidence through dance."</p>
                <p className="text-sm font-bold opacity-80">— Mrs. Sharma, Parent</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Styles */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Signature Styles</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">From high-energy Bollywood to soulful Contemporary, find the style that moves you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Bollywood', img: 'https://images.unsplash.com/photo-1516475429286-465d815a0df7?auto=format&fit=crop&q=80&w=800' },
              { title: 'Hip Hop', img: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&q=80&w=800' },
              { title: 'Contemporary', img: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&q=80&w=800' },
            ].map((style, i) => (
              <motion.div
                key={style.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer shadow-lg"
              >
                <img
                  src={style.img}
                  alt={style.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{style.title}</h3>
                  <Link to="/classes" className="text-brand-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
