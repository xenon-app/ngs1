import { Globe, Layout, Zap, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import WhatsAppModal from '../components/WhatsAppModal';

export default function Websites() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const handleOpenModal = (message: string) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };

  const industries = [
    { name: 'Startups', icon: <Zap size={24} /> },
    { name: 'Restaurants', icon: <Layout size={24} /> },
    { name: 'SaaS Products', icon: <Globe size={24} /> },
    { name: 'Portfolios', icon: <Search size={24} /> },
    { name: 'Small Businesses', icon: <Layout size={24} /> },
  ];

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <WhatsAppModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        phoneNumber="919798263469" 
        message={modalMessage} 
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Website Development</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We build modern, responsive, and high-performance websites that represent your brand and drive growth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Tailored Web Solutions for Every Industry
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              Whether you need a simple portfolio, a complex business platform, or a high-converting landing page, we deliver pixel-perfect code and stunning design.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {industries.map((industry) => (
                <div key={industry.name} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="text-blue-600">{industry.icon}</div>
                  <span className="font-medium text-slate-800">{industry.name}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleOpenModal('Hello')}
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-center"
              >
                Request Pricing
              </button>
              <button
                onClick={() => handleOpenModal('Hello')}
                className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-center"
              >
                Start a Project
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-3xl transform rotate-3"></div>
            <div className="relative bg-white p-2 rounded-2xl shadow-xl border border-slate-100">
              <div className="aspect-video bg-slate-100 rounded-xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-8 bg-slate-200 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="mt-8 p-8 flex flex-col items-center justify-center h-full text-slate-300">
                  <Globe size={64} className="mb-4 text-slate-300" />
                  <span className="text-lg font-medium">Modern Responsive Design</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
