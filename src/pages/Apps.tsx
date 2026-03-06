import { Smartphone, Layers, ShoppingBag, Rocket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import WhatsAppModal from '../components/WhatsAppModal';

export default function Apps() {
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
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Mobile App Development</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Native and cross-platform mobile applications that engage users and extend your business reach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            {
              title: 'Android Apps',
              description: 'Native Android applications optimized for performance and user experience on the world\'s most popular mobile OS.',
              icon: <Smartphone size={32} />,
            },
            {
              title: 'Cross-Platform',
              description: 'Build once, deploy everywhere. Efficient solutions that work seamlessly on both iOS and Android devices.',
              icon: <Layers size={32} />,
            },
            {
              title: 'Business Solutions',
              description: 'Custom apps for internal operations, customer management, and business process automation.',
              icon: <Rocket size={32} />,
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to build your app?</h2>
            <p className="text-slate-600 text-lg mb-6">
              From ordering systems to SaaS products, we bring your mobile app ideas to life with cutting-edge technology.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              {['Business Platforms', 'SaaS Products', 'Ordering Systems', 'Startups'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={() => handleOpenModal('Hello')}
            className="shrink-0 px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors flex items-center shadow-lg shadow-blue-600/20"
          >
            Request App Development <ArrowRight className="ml-2" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
