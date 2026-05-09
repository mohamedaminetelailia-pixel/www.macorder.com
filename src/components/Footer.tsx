import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-28 md:pb-12 text-mcd-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-mcd-yellow rounded-xl flex items-center justify-center font-display font-black text-2xl">M</div>
              <span className="font-display font-bold text-2xl tracking-tighter">McOrder</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-medium">
              Bringing the heat to your doorstep. Experience the next generation of quick-service dining with McOrder.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-mcd-yellow transition-colors group">
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {['Our Menu', 'Locations', 'Corporate', 'McDelivery', 'Gift Cards', 'Careers'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-gray-500 hover:text-mcd-red transition-colors text-sm font-medium">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">Support</h4>
            <ul className="flex flex-col gap-4">
              {['Contact Us', 'Feedback', 'FAQS', 'Privacy Policy', 'Cookie Policy', 'Terms of Use'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-gray-500 hover:text-mcd-red transition-colors text-sm font-medium">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">Join Our Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6 font-medium">Get the latest deals and menu updates straight to your inbox.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="you@example.com"
                className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-mcd-yellow transition-colors w-full"
              />
              <button className="bg-mcd-black text-white px-6 py-4 rounded-2xl font-bold hover:bg-gray-800 transition-colors w-full">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-8">
            <p className="text-xs font-bold text-gray-400">© 2026 McOrder Inc. All Rights Reserved.</p>
            <div className="hidden lg:flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <span>English (US)</span>
              <span>USD ($)</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 text-gray-400">
               <MapPin className="w-4 h-4" />
               <span className="text-xs font-bold uppercase tracking-widest">Global Sites</span>
             </div>
             <div className="flex items-center gap-2 text-gray-400">
               <Phone className="w-4 h-4" />
               <span className="text-xs font-bold uppercase tracking-widest">1-800-MCD-NOW</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
