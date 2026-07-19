import { content } from '../../constants/content';
import { motion } from 'framer-motion';

export default function Skills() {
  const { skills } = content;

  return (
    <section id="skills" className="pt-4 pb-16 px-6 md:px-12 max-w-7xl mx-auto relative">
      
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="text-center mb-16">
        <motion.h2 
          className="text-4xl md:text-5xl font-black text-textPrimary mb-4 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Skills</span>
        </motion.h2>
        <motion.p 
          className="text-textSecondary text-base md:text-lg max-w-2xl mx-auto font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {skills.subtitle}
        </motion.p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
        {skills.items.map((skill, idx) => (
          <motion.div 
            key={idx}
            className="group bg-surface/40 backdrop-blur-lg p-5 sm:p-6 rounded-[2rem] shadow-glass hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-all duration-300 border border-border/50 hover:border-accent/30 flex flex-col justify-between hover:-translate-y-2 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            {/* Subtle glow effect on hover */}
            <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-[30px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${skill.barColor}`}></div>
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-5 mb-6 text-center sm:text-left z-10">
              <div className={`p-3 sm:p-4 bg-background/80 backdrop-blur-md border border-border/50 rounded-2xl ${skill.color} mb-4 sm:mb-0 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                <skill.icon className="w-7 h-7 sm:w-9 sm:h-9 drop-shadow-md" />
              </div>
              <h3 className="font-extrabold text-textPrimary text-base sm:text-lg self-center group-hover:text-accent transition-colors">{skill.name}</h3>
            </div>
            
            <div className="z-10">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-textSecondary uppercase tracking-wider">Proficiency</span>
                <span className={`text-sm font-black ${skill.color}`}>{skill.proficiency}</span>
              </div>
              <div className="w-full h-2.5 bg-background/80 rounded-full overflow-hidden border border-border/30 p-[1px]">
                <motion.div 
                  className={`h-full ${skill.barColor} rounded-full shadow-[0_0_10px_currentColor]`}
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.proficiency }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                ></motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
