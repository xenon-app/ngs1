import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, ExternalLink } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber: string;
  message: string;
}

export default function WhatsAppModal({ isOpen, onClose, phoneNumber, message }: WhatsAppModalProps) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800"
          >
            {/* Header */}
            <div className="bg-green-600 p-6 flex justify-between items-center">
              <div className="flex items-center gap-3 text-white">
                <MessageCircle size={24} />
                <h3 className="font-bold text-lg">Connect on WhatsApp</h3>
              </div>
              <button 
                onClick={onClose}
                className="text-white/80 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400">
                <MessageCircle size={32} />
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Redirecting to WhatsApp...
              </h4>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                Click the button below to start a chat with our team regarding your inquiry.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-600/20 hover:shadow-green-600/40 hover:-translate-y-0.5"
              >
                Open in WhatsApp <ExternalLink size={18} />
              </a>
              
              <div className="mt-6 text-xs text-slate-400 dark:text-slate-500">
                You will be redirected to wa.me
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
