import { content } from '../../constants/content';
import { motion } from 'framer-motion';

export default function Education() {
  const { education, experience } = content;

  return (
    <section id="experience-education" className="pt-8 pb-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      
      {/* Background ambient light */}
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full -z-10"></div>
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-purple-500/10 blur-[100px] rounded-full -z-10"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500 mb-4 pb-2 tracking-tight">
          Experience & Education
        </h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-accent to-purple-500 mx-auto rounded-full shadow-[0_0_15px_rgba(14,165,233,0.5)]"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">
        
        {/* Experience Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-14 h-14 rounded-2xl bg-accent/20 backdrop-blur-md flex items-center justify-center text-accent text-3xl border border-accent/30 shadow-[0_0_20px_rgba(14,165,233,0.2)]">
              💼
            </div>
            <h3 className="text-3xl font-black text-textPrimary">
              {experience.title}
            </h3>
          </div>
          
          <div className="relative border-l-2 border-border/50 ml-7 space-y-12">
            {experience.items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative pl-10 group"
              >
                {/* Timeline Dot */}
                <div className="absolute w-5 h-5 bg-background border-4 border-accent rounded-full -left-[11px] top-1.5 group-hover:scale-125 group-hover:shadow-[0_0_15px_rgba(14,165,233,0.6)] transition-all duration-300 shadow-[0_0_10px_rgba(14,165,233,0.3)]"></div>
                
                {/* Card */}
                <div className="bg-surface/40 backdrop-blur-lg border border-border/50 p-7 rounded-[2rem] shadow-glass hover:shadow-[0_8px_32px_rgba(14,165,233,0.15)] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden relative z-10 hover:border-accent/30">
                  {/* Hover Glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl -z-10"></div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
                    <div>
                      <h4 className="text-2xl font-extrabold text-textPrimary mb-1">{item.title}</h4>
                      <p className="text-lg font-bold text-accent">{item.company}</p>
                    </div>
                    <span className="inline-flex shrink-0 px-4 py-1.5 text-xs font-black rounded-full bg-accent/10 text-accent uppercase tracking-wide border border-accent/20 backdrop-blur-sm shadow-sm">
                      {item.duration}
                    </span>
                  </div>
                  
                  <ul className="space-y-2.5 text-[15px] text-textSecondary opacity-90 mt-6 font-light">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start">
                        <span className="text-accent mr-3 font-bold text-lg leading-none mt-0.5">▹</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 backdrop-blur-md flex items-center justify-center text-purple-500 text-3xl border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
              🎓
            </div>
            <h3 className="text-3xl font-black text-textPrimary">
              {education.title}
            </h3>
          </div>
          
          <div className="relative border-l-2 border-border/50 ml-7 space-y-12">
            {education.items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative pl-10 group"
              >
                {/* Timeline Dot */}
                <div className="absolute w-5 h-5 bg-background border-4 border-purple-500 rounded-full -left-[11px] top-1.5 group-hover:scale-125 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.6)] transition-all duration-300 shadow-[0_0_10px_rgba(168,85,247,0.3)]"></div>
                
                {/* Card */}
                <div className="bg-surface/40 backdrop-blur-lg border border-border/50 p-7 rounded-[2rem] shadow-glass hover:shadow-[0_8px_32px_rgba(168,85,247,0.15)] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden relative z-10 hover:border-purple-500/30">
                  {/* Hover Glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl -z-10"></div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
                    <div>
                      <h4 className="text-2xl font-extrabold text-textPrimary leading-tight mb-1">{item.degree}</h4>
                      <p className="text-lg font-bold text-purple-500">{item.institution}</p>
                    </div>
                    {item.duration && (
                      <span className="inline-flex shrink-0 px-4 py-1.5 text-xs font-black rounded-full bg-purple-500/10 text-purple-500 uppercase tracking-wide border border-purple-500/20 backdrop-blur-sm shadow-sm">
                        {item.duration}
                      </span>
                    )}
                  </div>
                  
                  {item.score && (
                    <div className="inline-block mt-4">
                      <div className="relative p-[1.5px] rounded-xl bg-gradient-to-r from-accent to-purple-500 overflow-hidden shadow-[0_0_10px_rgba(14,165,233,0.3)] group-hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-shadow">
                        <div className="px-5 py-2.5 bg-background/95 rounded-[10px] backdrop-blur-sm">
                          <span className="text-sm font-black tracking-wide text-white">
                            {item.score}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
