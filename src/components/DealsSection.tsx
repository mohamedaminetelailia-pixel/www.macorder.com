import { DEALS } from '../data/mockData';
import { motion } from 'motion/react';
import { Ticket, Percent, Clock } from 'lucide-react';

export default function DealsSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-mcd-red bg-mcd-red/5 px-4 py-2 rounded-full mb-6">
            <Percent className="w-4 h-4" />
            <span className="font-bold uppercase tracking-widest text-xs">Unbeatable Value</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-4">
            Exclusive Deals <span className="text-mcd-red italic">Sizzling</span> Now
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Grab these limited-time offers before they're gone. Available for mobile order and pickup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DEALS.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col sm:flex-row group"
            >
              <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden">
                <img 
                  src={deal.image} 
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="flex-1 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-mcd-red text-xs font-bold uppercase mb-4">
                  <Clock className="w-3 h-3" />
                  Ends in 4h 23m
                </div>
                <h3 className="text-2xl font-display font-bold mb-2 uppercase italic">{deal.title}</h3>
                <p className="text-gray-500 mb-6 font-medium">{deal.subtitle}</p>
                
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between group-hover:border-mcd-yellow transition-colors">
                    <span className="font-mono font-bold text-gray-400 group-hover:text-mcd-black">{deal.code}</span>
                    <button className="text-xs font-bold text-mcd-red uppercase">Copy</button>
                  </div>
                  <button className="bg-mcd-yellow hover:bg-mcd-black hover:text-white p-3 rounded-xl transition-all">
                    <Ticket className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm font-medium text-gray-400 mb-8 italic">
            *Terms and conditions apply. See mobile app for details.
          </p>
          <button className="inline-flex items-center gap-2 text-mcd-black font-bold border-b-2 border-mcd-yellow pb-1 hover:border-mcd-red transition-colors">
            View All App Exclusives →
          </button>
        </div>
      </div>
    </section>
  );
}
