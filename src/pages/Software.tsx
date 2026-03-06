import { QrCode, ShoppingCart, BarChart3, Clock, Settings, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import WhatsAppModal from '../components/WhatsAppModal';

export default function Software() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const handleOpenModal = (message: string) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <WhatsAppModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        phoneNumber="919798263469" 
        message={modalMessage} 
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Software Solutions</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Powerful, scalable, and custom-built software to automate and grow your business.
          </p>
        </div>

        {/* Featured Product */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wide mb-6 w-fit">
                <QrCode size={14} /> Featured Product
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">QR Restaurant Ordering System</h2>
              <p className="text-slate-600 mb-8 leading-relaxed text-sm md:text-base">
                A comprehensive SaaS platform that revolutionizes the dining experience. Customers simply scan a QR code on their table to view the menu, customize orders, and pay directly from their smartphones—no app download required.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'QR menu system with instant updates',
                  'Real-time order tracking',
                  'Add/remove food quantity easily',
                  'Customer billing & payment integration',
                  'Comprehensive restaurant admin dashboard'
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 mt-1 shrink-0" size={18} />
                    <span className="text-slate-700 text-sm md:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {['React', 'Node.js', 'Express', 'SQLite', 'Socket.io'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => handleOpenModal('Hello')}
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-center"
                >
                  Buy Software
                </button>
                <button 
                  onClick={() => handleOpenModal('Hello')}
                  className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-center"
                >
                  Request Demo
                </button>
              </div>
            </div>
            <div className="bg-slate-100 flex items-center justify-center p-6 md:p-8 lg:h-auto">
              {/* Abstract representation of the app UI */}
              <div className="relative w-64 sm:w-full sm:max-w-md aspect-[9/16] bg-white rounded-[2rem] shadow-2xl border-8 border-slate-900 overflow-hidden transform scale-100 hover:scale-105 transition-transform duration-500">
                <div className="bg-slate-900 h-8 w-full flex justify-center items-center">
                  <div className="w-20 h-4 bg-black rounded-b-xl"></div>
                </div>
                  <div className="p-4 bg-slate-50 h-full overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                      <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                      <div className="w-24 h-4 bg-slate-200 rounded"></div>
                      <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                    </div>
                    <div className="w-full h-40 bg-blue-100 rounded-xl mb-6 flex items-center justify-center">
                      <QrCode size={48} className="text-blue-300" />
                    </div>
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-4 p-3 bg-white rounded-xl shadow-sm">
                          <div className="w-16 h-16 bg-slate-100 rounded-lg shrink-0"></div>
                          <div className="flex-1">
                            <div className="w-3/4 h-4 bg-slate-200 rounded mb-2"></div>
                            <div className="w-1/2 h-3 bg-slate-100 rounded"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100">
                      <div className="w-full h-12 bg-blue-600 rounded-xl"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </motion.div>

        {/* Custom Software Section */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center text-white">
          <Settings size={48} className="mx-auto text-blue-400 mb-6" />
          <h2 className="text-3xl font-bold mb-4">Need Custom Software?</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-lg">
            Every business is unique. We build custom software solutions tailored specifically to your operational needs and business goals.
          </p>
          <button
            onClick={() => handleOpenModal('Hello')}
            className="inline-flex items-center px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-blue-50 transition-colors"
          >
            Request Software <ArrowRight className="ml-2" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
