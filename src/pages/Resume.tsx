import { Mail, MapPin, Phone, Download, Code, Database, Rocket, Briefcase, Lightbulb, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Resume() {
  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 mb-12 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Divyanshu Kumar</h1>
              <p className="text-blue-400 text-xl font-medium mb-6">Founder & Lead Developer</p>
              
              <div className="flex flex-col sm:flex-row gap-4 text-slate-300 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-blue-500" />
                  <span>Bihar, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-blue-500" />
                  <a href="mailto:divyanshucmd@gmail.com" className="hover:text-white transition-colors">divyanshucmd@gmail.com</a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-blue-500" />
                  <a href="tel:+919798263469" className="hover:text-white transition-colors">+91-9798263469</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-2">Professional Summary</h2>
          <p className="text-slate-700 leading-relaxed text-lg">
            Entrepreneur and developer building a QR-based restaurant ordering SaaS platform that allows customers to scan a table QR code, view menus, adjust quantity, and place orders directly from their phone. Experienced in web development, backend systems, real-time communication, and startup product development. Focused on creating scalable digital solutions for restaurants and small businesses.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-2">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3 mb-4 text-blue-600">
                <Code size={24} />
                <h3 className="font-bold text-slate-900">Web Development</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li>React.js</li>
                <li>Node.js</li>
                <li>Express.js</li>
                <li>WebSocket / Socket.io</li>
              </ul>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3 mb-4 text-blue-600">
                <Database size={24} />
                <h3 className="font-bold text-slate-900">Backend & Data</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li>SQLite Database</li>
                <li>API Integration</li>
                <li>Payment Integration (UPI)</li>
                <li>Real-time Systems</li>
              </ul>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3 mb-4 text-blue-600">
                <Rocket size={24} />
                <h3 className="font-bold text-slate-900">Product Strategy</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li>SaaS Product Development</li>
                <li>Startup Product Planning</li>
                <li>Business Automation</li>
                <li>Scalable Architecture</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-2">Projects</h2>
          
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-900">QR Restaurant Ordering System (SaaS)</h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase">Flagship</span>
              </div>
              <p className="text-slate-700 mb-4">
                A comprehensive SaaS platform where customers scan QR codes on tables to view digital menus, manage cart items, and place orders directly to the kitchen.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-4">
                <p className="text-blue-800 font-medium text-sm">
                  <span className="font-bold">Goal:</span> Help small restaurants digitize ordering without expensive POS systems.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Express', 'SQLite', 'Socket.io'].map(tech => (
                  <span key={tech} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded border border-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Online Seat Booking at Salon</h3>
              <p className="text-slate-700 mb-4">
                A digital booking system allowing customers to reserve seats and services at salons in advance, reducing wait times and improving business management.
              </p>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Express', 'SQLite'].map(tech => (
                  <span key={tech} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded border border-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Business / Startup */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-2">Business / Startup</h2>
          <div className="bg-slate-900 text-white p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="text-blue-400" size={28} />
              <div>
                <h3 className="text-xl font-bold">NextGen Software</h3>
                <p className="text-slate-400 text-sm">(Proposed Trade Name)</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6">
              Founder working on launching a comprehensive restaurant technology platform.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'QR code ordering',
                'Online menu system',
                'Restaurant management tools',
                'Digital billing'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interests */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-2">Interests</h2>
          <div className="flex flex-wrap gap-3">
            {[
              'Technology startups',
              'SaaS products',
              'Automation systems',
              'Restaurant tech solutions',
              'Building scalable web platforms'
            ].map((interest, index) => (
              <div key={index} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm text-slate-700">
                <Lightbulb size={16} className="text-yellow-500" />
                <span>{interest}</span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
