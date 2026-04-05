import React from 'react';
import { motion } from 'motion/react';
import { Clock, Check, Star, Users, Calendar } from 'lucide-react';

const danceClasses = [
  {
    id: 'bollywood',
    name: 'Bollywood',
    description: 'High-energy, expressive dance style inspired by Indian cinema. Perfect for fitness and fun.',
    levels: ['Beginner', 'Intermediate', 'Advanced'],
    duration: '60 mins',
    image: 'https://images.unsplash.com/photo-1516475429286-465d815a0df7?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'hiphop',
    name: 'Hip Hop',
    description: 'Urban street dance including popping, locking, and breaking. Learn the latest commercial moves.',
    levels: ['Beginner', 'Open Level'],
    duration: '90 mins',
    image: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'classical',
    name: 'Classical (Kathak)',
    description: 'Traditional Indian classical dance focusing on footwork, spins, and storytelling.',
    levels: ['Foundation', 'Intermediate'],
    duration: '120 mins',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    description: 'A fluid style combining elements of modern, jazz, and classical ballet with emotional expression.',
    levels: ['Intermediate', 'Advanced'],
    duration: '75 mins',
    image: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&q=80&w=800',
  }
];

const pricing = [
  {
    name: 'Trial Class',
    price: '₹299',
    features: ['1 Single Session', 'Any Dance Style', 'Meet the Instructor', 'Studio Tour'],
    cta: 'Book Trial',
    popular: false,
  },
  {
    name: 'Monthly Membership',
    price: '₹2,499',
    features: ['8 Classes per Month', 'Access to 2 Styles', 'Performance Opportunities', 'Progress Tracking'],
    cta: 'Join Now',
    popular: true,
  },
  {
    name: 'Unlimited Pass',
    price: '₹4,999',
    features: ['Unlimited Classes', 'All Dance Styles', '1-on-1 Mentorship', 'Workshop Discounts'],
    cta: 'Go Unlimited',
    popular: false,
  }
];

const schedule = [
  { day: 'Monday', classes: [{ time: '05:00 PM', name: 'Bollywood (Beg)', instructor: 'Akshay' }, { time: '07:00 PM', name: 'Hip Hop', instructor: 'Rahul' }] },
  { day: 'Tuesday', classes: [{ time: '05:00 PM', name: 'Kathak', instructor: 'Priya' }, { time: '07:00 PM', name: 'Contemporary', instructor: 'Akshay' }] },
  { day: 'Wednesday', classes: [{ time: '05:00 PM', name: 'Bollywood (Int)', instructor: 'Akshay' }, { time: '07:00 PM', name: 'Hip Hop', instructor: 'Rahul' }] },
  { day: 'Thursday', classes: [{ time: '05:00 PM', name: 'Kathak', instructor: 'Priya' }, { time: '07:00 PM', name: 'Contemporary', instructor: 'Akshay' }] },
  { day: 'Friday', classes: [{ time: '05:00 PM', name: 'Bollywood (Beg)', instructor: 'Akshay' }, { time: '07:00 PM', name: 'Hip Hop', instructor: 'Rahul' }] },
  { day: 'Saturday', classes: [{ time: '10:00 AM', name: 'Kids Special', instructor: 'Priya' }, { time: '04:00 PM', name: 'Workshop', instructor: 'Guest' }] },
];

export const Classes = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 bg-brand-primary text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            Our Classes
          </motion.h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Find the perfect class for your style, level, and schedule.
          </p>
        </div>
      </section>

      {/* Class List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {danceClasses.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-8 bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="md:w-1/2 h-64 md:h-auto">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <h3 className="text-3xl font-serif font-bold mb-4">{item.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={16} className="text-brand-primary" />
                      <span>Duration: {item.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Users size={16} className="text-brand-primary" />
                      <span>Levels: {item.levels.join(', ')}</span>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-white border-2 border-brand-primary text-brand-primary font-bold rounded-xl hover:bg-brand-primary hover:text-white transition-all">
                    Class Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timetable */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Weekly Timetable</h2>
            <p className="text-gray-400">Plan your week with our dynamic class schedule.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schedule.map((day, i) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
              >
                <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Calendar size={20} className="text-brand-primary" />
                  {day.day}
                </h4>
                <div className="space-y-6">
                  {day.classes.map((c, j) => (
                    <div key={j} className="flex justify-between items-start border-l-2 border-brand-primary pl-4">
                      <div>
                        <p className="text-sm text-gray-400 mb-1">{c.time}</p>
                        <p className="font-bold">{c.name}</p>
                      </div>
                      <p className="text-xs font-bold text-brand-primary uppercase">{c.instructor}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Simple Pricing</h2>
            <p className="text-gray-600">Choose the plan that fits your dance goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 rounded-3xl border ${plan.popular ? 'border-brand-primary bg-brand-primary/5 shadow-2xl relative' : 'border-gray-100 bg-white'}`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-serif font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 text-sm">/month</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-600">
                      <Check size={18} className="text-brand-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-brand-primary text-white hover:bg-brand-primary/90 shadow-lg shadow-brand-primary/20' : 'bg-gray-900 text-white hover:bg-gray-800'}`}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">What Our Students Say</h2>
            <div className="flex justify-center gap-1 text-brand-accent">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Anjali R.', text: 'Akshay Dance Academy is where I found my confidence. The instructors are patient and the vibe is amazing!', role: 'Student (2 Years)' },
              { name: 'Vikram S.', text: 'The best hip hop classes in Sion. Rahul sir is a legend. Highly recommend for anyone serious about dance.', role: 'Student (1 Year)' },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100"
              >
                <p className="text-lg text-gray-600 italic mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
