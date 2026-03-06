import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import TextGlow from '../components/TextGlow';
import { Code, Globe, Smartphone, Server, Database, Zap, Layout, Terminal, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  const technologies = [
    { name: 'React', icon: <Code size={28} />, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Node.js', icon: <Server size={28} />, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Express', icon: <Terminal size={28} />, color: 'text-slate-700', bg: 'bg-slate-100' },
    { name: 'SQLite', icon: <Database size={28} />, color: 'text-blue-700', bg: 'bg-blue-50' },
    { name: 'Socket.io', icon: <Zap size={28} />, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { name: 'REST APIs', icon: <Layout size={28} />, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="bg-white">
      <Hero />

      {/* Services Section */}
      <section className="py-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to elevate your business in the modern era.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon={<Code size={28} />}
              title="Software Development"
              description="Custom SaaS products and business automation tools designed to streamline your operations."
              link="/software"
              delay={0.1}
            />
            <ServiceCard
              icon={<Globe size={28} />}
              title="Website Development"
              description="Modern responsive business websites and SaaS platforms that convert visitors into customers."
              link="/websites"
              delay={0.2}
            />
            <ServiceCard
              icon={<Smartphone size={28} />}
              title="Mobile App Development"
              description="Native Android and cross-platform mobile applications for seamless user experiences."
              link="/apps"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Tech Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Technology Stack</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We use the latest and most reliable technologies to build scalable solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`p-4 rounded-full ${tech.bg} ${tech.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {tech.icon}
                </div>
                <span className="font-bold text-slate-700 group-hover:text-slate-900 transition-colors">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 relative overflow-hidden">
        {/* Static Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <TextGlow className="h-[600px] bg-slate-900" text="CONTACT" textAlignment="top">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-32 md:pt-40">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg leading-tight">
                Need custom software<br/>for your business?
              </h2>
              <p className="text-xl text-slate-300 mb-10 drop-shadow-md max-w-2xl mx-auto">
                Let's discuss how we can help you build the perfect solution for your needs.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-full hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-900/50 hover:shadow-blue-600/50 hover:-translate-y-1 duration-300"
              >
                Contact Us Today <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </TextGlow>
      </section>
    </div>
  );
}
