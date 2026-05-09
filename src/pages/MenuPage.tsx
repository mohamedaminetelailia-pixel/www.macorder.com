import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import CategoryBar from '../components/CategoryBar';
import ProductCard from '../components/ProductCard';
import { MENU_ITEMS } from '../data/mockData';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-gray-50 min-h-screen"
    >
      {/* Search & Header */}
      <div className="bg-white border-b border-gray-100 py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8">
            <div>
              <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-mcd-red transition-colors mb-4 text-sm font-bold uppercase tracking-widest">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
              <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight">
                Our <span className="text-mcd-red italic">Delicious</span> Menu
              </h1>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-grow md:w-80 group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-mcd-yellow transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-14 pr-6 py-4 focus:outline-none focus:border-mcd-yellow focus:bg-white transition-all shadow-sm"
                />
              </div>
              <button className="p-4 bg-gray-50 border border-gray-100 rounded-2xl hover:bg-mcd-yellow transition-colors shadow-sm">
                <SlidersHorizontal className="w-6 h-6" />
              </button>
            </div>
          </div>

          <CategoryBar selected={selectedCategory} onSelect={setSelectedCategory} />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {filteredItems.length > 0 ? (
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProductCard item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-32">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
               <Search className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-display font-bold text-gray-400">No items found</h3>
            <p className="text-gray-400 max-w-sm mx-auto mt-2 font-medium">Try adjusting your search or category filters to find what you're craving.</p>
            <button 
              onClick={() => {setSelectedCategory("All"); setSearchQuery("");}}
              className="mt-8 text-mcd-red font-bold hover:underline"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Info */}
      <div className="fixed bottom-32 right-8 hidden lg:block z-40">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 max-w-[240px]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-mcd-yellow/10 rounded-xl flex items-center justify-center text-mcd-yellow">
              <Filter className="w-5 h-5 fill-current" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Filters</p>
              <p className="text-sm font-bold">Smart Filters</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">
            Personalize your menu view based on diet, allergens, or calorie counts.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
