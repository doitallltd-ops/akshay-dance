import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';

export const Booking = () => {
  const [step, setStep] = React.useState(1);
  const [selectedClass, setSelectedClass] = React.useState('');

  return (
    <div className="pt-20">
      <section className="py-24 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Book Your <span className="text-brand-primary">Class</span></h1>
            <p className="text-gray-600">Start your dance journey with us in just a few clicks.</p>
          </div>

          {/* Progress Bar */}
          <div className="flex justify-between mb-12 relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= s ? 'bg-brand-primary text-white scale-110' : 'bg-white border-2 border-gray-200 text-gray-400'
                }`}
              >
                {s}
              </div>
            ))}
          </div>

          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100"
          >
            {step === 1 && (
              <div className="space-y-8">
                <h3 className="text-2xl font-serif font-bold mb-6">Select a Class Type</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: 'trial', name: 'Trial Session', price: '₹299', desc: 'Perfect for beginners' },
                    { id: 'monthly', name: 'Monthly Batch', price: '₹2,499', desc: '8 sessions per month' },
                    { id: 'workshop', name: 'Special Workshop', price: '₹999', desc: 'One-time masterclass' },
                    { id: 'private', name: 'Private Lesson', price: '₹1,500', desc: '1-on-1 personalized training' },
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setSelectedClass(type.name);
                        setStep(2);
                      }}
                      className="p-6 rounded-2xl border-2 border-gray-100 text-left hover:border-brand-primary hover:bg-brand-primary/5 transition-all group"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-lg">{type.name}</span>
                        <span className="text-brand-primary font-bold">{type.price}</span>
                      </div>
                      <p className="text-sm text-gray-500">{type.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <h3 className="text-2xl font-serif font-bold mb-6">Select Date & Time</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-500 uppercase">Preferred Date</label>
                    <input type="date" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-brand-primary" />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-500 uppercase">Available Slots</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['10:00 AM', '04:00 PM', '06:00 PM', '08:00 PM'].map((time) => (
                        <button key={time} className="p-3 text-sm border border-gray-200 rounded-lg hover:bg-brand-primary hover:text-white transition-all">
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-8">
                  <button onClick={() => setStep(1)} className="text-gray-500 font-bold">Back</button>
                  <button onClick={() => setStep(3)} className="px-8 py-4 bg-brand-primary text-white rounded-xl font-bold flex items-center gap-2">
                    Continue to Payment <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-4">Ready to Dance?</h3>
                <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                  You've selected <span className="font-bold text-gray-900">{selectedClass}</span>. Complete the secure payment to confirm your spot.
                </p>
                <button className="w-full py-5 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition-all mb-4">
                  <CreditCard size={24} /> Pay with Razorpay
                </button>
                <p className="text-xs text-gray-400">Secure payment gateway. No hidden charges.</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Event Calendar Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-4">Upcoming Events</h2>
              <p className="text-gray-600">Workshops, performances, and masterclasses you can't miss.</p>
            </div>
            <button className="text-brand-primary font-bold flex items-center gap-2">View Full Calendar <ArrowRight size={20} /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Summer Dance Intensive', date: 'May 15-20', type: 'Workshop' },
              { title: 'Annual Showcase 2024', date: 'June 10', type: 'Performance' },
              { title: 'Hip Hop Masterclass', date: 'May 28', type: 'Workshop' },
            ].map((event, i) => (
              <div key={i} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all">
                <span className="inline-block px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase mb-4">{event.type}</span>
                <h4 className="text-xl font-bold mb-4">{event.title}</h4>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar size={16} />
                  <span>{event.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
