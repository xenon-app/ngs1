import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import GlowCursor from './GlowCursor';
import TextGlow from './TextGlow';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-blue-900/20 blur-3xl"></div>
        <div className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-3xl"></div>
      </div>

      <GlowCursor className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" glowColor="rgba(56, 189, 248, 0.15)">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900/50 text-blue-300 text-xs font-semibold tracking-wide uppercase mb-6 border border-blue-800">
              NextGen Software (NGS)
            </span>
            
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
              Building Modern <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Software</span> for Future Business
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-3xl mx-auto">
              We build modern software, websites, and mobile applications for businesses and startups. Transform your ideas into scalable digital reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                to="/software"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/30 flex items-center justify-center gap-2"
              >
                View Software <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-semibold rounded-full border border-slate-700 hover:bg-slate-800 hover:border-slate-600 transition-all flex items-center justify-center"
              >
                Contact Us
              </Link>
            </div>

            {/* Interactive Text Glow Effect */}
            <div className="rounded-2xl overflow-hidden border border-slate-800/50 shadow-2xl shadow-black/50">
              <TextGlow />
            </div>
          </motion.div>
        </div>
      </GlowCursor>
    </section>
  );
}
