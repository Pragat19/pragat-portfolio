import { content } from '../../constants/content';
import { motion } from 'framer-motion';

export default function About() {
  const { about } = content;

  return (
    <section id="about" className="pt-12 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full -z-10"></div>
      
      {/* Illustration Side */}
      <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1 relative">
        <motion.div 
          className="relative w-full max-w-md"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative backgrounds */}
          <div className="absolute inset-0 bg-accent/20 transform rotate-45 scale-75 rounded-[3rem] -z-10 blur-xl animate-pulse-slow"></div>
          
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 mx-auto">
             <div className="w-full h-full rounded-full overflow-hidden border-8 border-surface/50 backdrop-blur-sm shadow-[0_0_30px_rgba(14,165,233,0.3)]">
               <img src="/pragat.png" alt="About Portrait" className="w-full h-full object-cover scale-110 hover:scale-125 transition-transform duration-700" />
             </div>
             
             {/* Floating badges */}
             <div className="absolute top-4 right-0 bg-surface/60 backdrop-blur-lg border border-border/50 p-4 rounded-2xl shadow-glass animate-bounce-slow">
               <span className="text-2xl font-bold text-yellow-400">JS</span>
             </div>
             <div className="absolute bottom-1/4 -left-4 bg-surface/60 backdrop-blur-lg border border-border/50 p-4 rounded-2xl shadow-glass animate-bounce-slow" style={{ animationDelay: '1s' }}>
               <span className="text-2xl font-bold text-blue-400">⚛️</span>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Content Side */}
      <div className="w-full md:w-1/2 order-1 md:order-2">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500 mb-6 tracking-tight">
            {about.title}
          </h2>
          
          <p className="text-textSecondary text-lg leading-relaxed mb-10 font-light">
            {about.description}
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap gap-8 sm:gap-12 mb-10">
            {about.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col text-center bg-surface/30 backdrop-blur-md border border-border/30 p-6 rounded-2xl shadow-sm hover:shadow-[0_0_20px_rgba(14,165,233,0.2)] hover:-translate-y-1 transition-all duration-300 min-w-[120px]">
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500 mb-2">{stat.value}</span>
                <span className="text-xs text-textPrimary uppercase tracking-widest font-bold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

    </section>
  );
}
