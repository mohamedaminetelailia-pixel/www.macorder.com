import { Search, ShoppingBag, MapPin, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8",
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <svg 
              viewBox="0 0 24 24" 
              className="w-10 h-10 fill-mcd-yellow"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" className="opacity-0"/>
              {/* Simplified Golden Arches like path */}
              <path d="M4 18V9c0-1.65 1.35-3 3-3s3 1.35 3 3v9M14 18V9c0-1.65 1.35-3 3-3s3 1.35 3 3v9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            <span className="font-display font-bold text-2xl tracking-tighter hidden sm:block">McOrder</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/menu" className="font-medium hover:text-mcd-red transition-colors">Our Menu</Link>
            <Link to="/deals" className="font-medium hover:text-mcd-red transition-colors">Deals</Link>
            <Link to="/rewards" className="font-medium hover:text-mcd-red transition-colors">Rewards</Link>
            <Link to="/locations" className="font-medium hover:text-mcd-red transition-colors">Restaurant Locator</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden md:flex items-center gap-2 text-sm font-medium">
            <MapPin className="w-4 h-4 text-mcd-red" />
            <span>Find a Restaurant</span>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-mcd-red text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">3</span>
            </button>
            <Link 
              to="/order" 
              className="bg-mcd-yellow hover:bg-yellow-400 text-mcd-black px-6 py-2 rounded-full font-bold transition-all shadow-sm hover:shadow-md hidden sm:block"
            >
              Order Now
            </Link>
            <button className="lg:hidden p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
