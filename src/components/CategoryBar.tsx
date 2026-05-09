import { CATEGORIES } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface CategoryBarProps {
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryBar({ selected, onSelect }: CategoryBarProps) {
  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide py-8">
      <button
        onClick={() => onSelect("All")}
        className={cn(
          "px-8 py-3 rounded-full font-bold whitespace-nowrap transition-all border-2",
          selected === "All" 
            ? "bg-mcd-red border-mcd-red text-white shadow-lg" 
            : "bg-white border-gray-100 text-gray-500 hover:border-mcd-red hover:text-mcd-red"
        )}
      >
        All Items
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={cn(
            "px-8 py-3 rounded-full font-bold whitespace-nowrap transition-all border-2",
            selected === category 
              ? "bg-mcd-red border-mcd-red text-white shadow-lg" 
              : "bg-white border-gray-100 text-gray-500 hover:border-mcd-red hover:text-mcd-red"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
