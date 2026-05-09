import { motion } from 'motion/react';
import { Gift, Zap, Smartphone } from 'lucide-react';

export default function RewardsBanner() {
  return (
    <section className="py-24 bg-mcd-black relative overflow-hidden">
      {/* Decorative Arches */}
      <div className="absolute top-0 right-0 w-96 h-96 border-[40px] border-mcd-yellow/10 rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 border-[30px] border-mcd-red/10 rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-[3rem] p-8 md:p-16 border border-gray-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-3 bg-mcd-yellow text-mcd-black px-4 py-2 rounded-full mb-8">
                <Gift className="w-5 h-5 fill-current" />
                <span className="font-bold text-sm uppercase tracking-wider">Start Earning Points</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8 leading-[0.9] tracking-tighter">
                Everything tastes better <br />
                <span className="text-mcd-yellow">when it's free.</span>
              </h2>
              
              <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-lg">
                Join MyMcDonald’s Rewards and earn points on every order to redeem for free food, exclusive deals, and more.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-mcd-yellow shrink-0">
                    <Zap className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Earn Points</h4>
                    <p className="text-sm text-gray-500">100 points for every $1 spent on all your favorites.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-mcd-red shrink-0">
                    <Smartphone className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">App Exclusive</h4>
                    <p className="text-sm text-gray-500">Unlock hidden deals and special bonus point events.</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-mcd-yellow text-mcd-black px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-mcd-yellow/20">
                  Join Rewards
                </button>
                <button className="flex items-center justify-center gap-2 text-white font-bold px-10 py-4 rounded-full border border-gray-700 hover:bg-white/5 transition-colors">
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative flex justify-center">
              <motion.div
                initial={{ rotate: -10, y: 50 }}
                whileInView={{ rotate: -5, y: 0 }}
                viewport={{ once: true }}
                className="relative z-20 w-64 md:w-80"
              >
                <div className="bg-gray-800 rounded-[2.5rem] p-2 shadow-2xl border border-gray-700">
                  <img 
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop" 
                    alt="App Screen"
                    className="w-full h-auto rounded-[2rem]"
                  />
                </div>
                
                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -right-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 w-48"
                >
                  <div className="w-10 h-10 rounded-full bg-mcd-yellow flex items-center justify-center text-mcd-black font-bold">1k</div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Points Balance</p>
                    <p className="text-sm font-bold">Claim Free Fries</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  className="absolute -left-12 bottom-1/4 bg-mcd-red p-4 rounded-2xl shadow-xl flex items-center gap-3 w-48 text-white"
                >
                  <Gift className="w-6 h-6" />
                  <div>
                    <p className="text-[10px] font-bold text-white/60 uppercase">Unlocked</p>
                    <p className="text-sm font-bold">Free McNuggets</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
