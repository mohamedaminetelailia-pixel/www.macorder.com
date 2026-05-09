import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Phone, ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const STORES = [
  {
    id: "s1",
    name: "Main St & 5th Ave",
    address: "123 Main Street, New York, NY 10001",
    hours: "Open 24 Hours",
    distance: "0.8 miles",
    features: ["Drive-Thru", "McDelivery", "WiFi"]
  },
  {
    id: "s2",
    name: "Broadway Plaza",
    address: "456 Broadway, New York, NY 10013",
    hours: "Open until 11:00 PM",
    distance: "1.2 miles",
    features: ["Drive-Thru", "PlayPlace", "McDelivery"]
  }
];

export default function LocationsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 min-h-screen bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Side Panel */}
          <div className="lg:w-1/3">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-mcd-red transition-colors mb-6 text-sm font-bold uppercase tracking-widest">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
            <h1 className="text-4xl font-display font-extrabold tracking-tight mb-8">
              Find a <span className="text-mcd-red italic">McDonald’s</span>
            </h1>

            <div className="relative mb-8">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Zip code or City"
                className="w-full bg-white border border-gray-100 rounded-2xl pl-14 pr-6 py-4 focus:outline-none focus:border-mcd-yellow shadow-sm"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-mcd-red">
                <Navigation className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {STORES.map((store) => (
                <div key={store.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-bold text-lg group-hover:text-mcd-red transition-colors">{store.name}</h3>
                    <span className="text-xs font-bold text-gray-400 uppercase">{store.distance}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <MapPin className="w-4 h-4 text-mcd-red" />
                    {store.address}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                    <Clock className="w-4 h-4 text-mcd-red" />
                    {store.hours}
                  </div>
                  <div className="flex gap-2 mb-6">
                    {store.features.map(f => (
                      <span key={f} className="text-[10px] font-bold bg-gray-50 px-2 py-1 rounded-md uppercase tracking-wider text-gray-400">{f}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="bg-mcd-yellow py-3 rounded-xl font-bold text-sm shadow-sm">Order Here</button>
                    <button className="border border-gray-100 py-3 rounded-xl font-bold text-sm hover:bg-gray-50">Directions</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="lg:w-2/3 h-[500px] lg:h-auto bg-gray-200 rounded-[3rem] overflow-hidden relative shadow-inner">
            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-73.985,40.748,12,0/800x600?access_token=pk.ey')] bg-cover bg-center grayscale opacity-80" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-white/80 backdrop-blur-md px-8 py-4 rounded-full border border-white/40 shadow-xl flex items-center gap-3">
                 <div className="w-3 h-3 bg-mcd-red rounded-full animate-bounce" />
                 <span className="font-bold">Map integration would load here</span>
               </div>
            </div>
            
            {/* Custom Markers */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
               <div className="w-10 h-10 bg-mcd-red rounded-full flex items-center justify-center text-white shadow-2xl animate-pulse">
                 <MapPin className="w-6 h-6 fill-current" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
