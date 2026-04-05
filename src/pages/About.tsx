import React from 'react';
import { motion } from 'motion/react';
import { Award, Target, Eye, CheckCircle2, Trophy } from 'lucide-react';

const instructors = [
  {
    name: 'Akshay Kumar',
    role: 'Founder & Lead Instructor',
    specialty: 'Bollywood & Contemporary',
    bio: 'With over 15 years of professional dance experience, Akshay has choreographed for major events and trained thousands of students.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Priya Singh',
    role: 'Senior Instructor',
    specialty: 'Classical Kathak',
    bio: 'A Visharad in Kathak, Priya brings grace and technical depth to our classical dance department.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Rahul Mehta',
    role: 'Hip Hop Specialist',
    specialty: 'Urban & Popping',
    bio: 'Rahul has represented India in international street dance competitions and brings the latest urban styles to Sion.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800',
  }
];

export const About = () => {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/10 blur-3xl rounded-full translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            Our <span className="text-brand-primary">Story</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            From a small studio in Sion to one of Mumbai's most respected dance institutions, our journey has been fueled by movement and passion.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide high-quality dance education that inspires creativity, builds confidence, and fosters a lifelong love for the arts.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-secondary/10 text-brand-secondary flex items-center justify-center mb-6">
                <Eye size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a global center for dance excellence, where tradition meets innovation and every student discovers their unique rhythm.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 text-brand-accent flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Our Values</h3>
              <p className="text-gray-600 leading-relaxed">
                Integrity, inclusivity, and excellence. We celebrate diversity and believe that everyone has the potential to dance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Meet Our Instructors</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Learn from the best in the industry. Our instructors are passionate performers and dedicated teachers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {instructors.map((instructor, i) => (
              <motion.div
                key={instructor.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 group"
              >
                <div className="h-80 overflow-hidden">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-1">{instructor.name}</h3>
                  <p className="text-brand-primary font-bold text-sm mb-4 uppercase tracking-wider">{instructor.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{instructor.bio}</p>
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase">
                    <CheckCircle2 size={16} className="text-brand-primary" />
                    <span>Specialty: {instructor.specialty}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold mb-8">Our Achievements</h2>
              <div className="space-y-6">
                {[
                  'Winner of "Mumbai Dance League" 2023',
                  'Choreographed for Star Plus Reality Shows',
                  'Over 10,000 students trained since 2012',
                  'Best Dance Academy Award - Sion East (2021, 2022)',
                  'Official partners for Mumbai Cultural Festival',
                ].map((achievement, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                      <Trophy size={20} />
                    </div>
                    <span className="font-medium text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1516475429286-465d815a0df7?auto=format&fit=crop&q=80&w=600"
                alt="Performance 1"
                className="rounded-2xl shadow-lg"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&q=80&w=600"
                alt="Performance 2"
                className="rounded-2xl shadow-lg mt-8"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
