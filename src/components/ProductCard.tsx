import { motion } from 'motion/react';
import { Plus, Flame, Info } from 'lucide-react';
import { MenuItem } from '../data/mockData';
import { cn } from '../lib/utils';

interface ProductCardProps {
  item: MenuItem;
  onAdd?: (id: string) => void;
}

export default function ProductCard({ item, onAdd }: ProductCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all p-4 group overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-square mb-4 rounded-2xl overflow-hidden bg-gray-50">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {item.isPopular && (
          <div className="absolute top-2 left-2 bg-mcd-red text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <Flame className="w-3 h-3" />
            POPULAR
          </div>
        )}
        <button className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-500 hover:text-mcd-red hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
          <Info className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1">
        <p className="text-xs font-bold text-mcd-red uppercase tracking-wider mb-1">{item.category}</p>
        <h3 className="font-display font-bold text-lg mb-1 leading-tight">{item.name}</h3>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">{item.description}</p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-400 line-through">${(item.price * 1.2).toFixed(2)}</span>
          <span className="text-xl font-extrabold text-mcd-black">${item.price}</span>
        </div>
        <button 
          onClick={() => onAdd?.(item.id)}
          className="bg-mcd-yellow hover:bg-mcd-red hover:text-white p-3 rounded-2xl transition-all transform active:scale-90 flex items-center gap-2 group/btn"
        >
          <span className="font-bold text-sm hidden group-hover/btn:block pl-2">Add to Cart</span>
          <Plus className="w-5 h-5 stroke-[3px]" />
        </button>
      </div>
    </motion.div>
  );
}
