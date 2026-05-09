import { MENU_ITEMS } from '../data/mockData';
import ProductCard from './ProductCard';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function FeaturedProducts() {
  const featured = MENU_ITEMS.filter(item => item.isPopular).slice(0, 4);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-mcd-red mb-4">
              <Sparkles className="w-5 h-5 fill-current" />
              <span className="font-bold uppercase tracking-widest text-sm">Customer Favorites</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
              Popular <span className="text-mcd-red text-stroke">Right Now</span>
            </h2>
          </div>
          <button className="text-mcd-red font-bold flex items-center gap-2 group">
            View Full Menu 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .text-stroke {
          -webkit-text-stroke: 1px currentColor;
          color: transparent;
        }
      `}</style>
    </section>
  );
}
