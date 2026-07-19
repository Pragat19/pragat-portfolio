import { content } from '../../constants/content';
import { motion } from 'framer-motion';

export default function Projects() {
  const { projects } = content;

  return (
    <section id="projects" className="pt-4 pb-12 px-6 md:px-12 max-w-7xl mx-auto mb-12 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-purple-500/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="text-center mb-10">
        <motion.h2 
          className="text-4xl md:text-5xl font-black text-textPrimary mb-4 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Projects</span>
        </motion.h2>
        <motion.p 
          className="text-textSecondary text-base md:text-lg max-w-2xl mx-auto font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {projects.subtitle}
        </motion.p>
      </div>

      <div 
        className="overflow-hidden relative pb-8 pt-4 w-screen ml-[calc(50%-50vw)]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          ::-webkit-scrollbar { display: none; }
          .marquee-container {
            display: flex;
            width: max-content;
            animation: scroll 40s linear infinite;
          }
          .marquee-container:hover {
            animation-play-state: paused;
          }
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.3333%); }
          }
        `}} />
        
        {/* We duplicate the items 3 times for a seamless infinite loop. 
            The animation translates exactly 1/3 of the total width. */}
        <div className="marquee-container gap-6 md:gap-8 px-4 py-4">
          {[...projects.items, ...projects.items, ...projects.items].map((project, idx) => (
            <motion.div 
              key={idx}
              className="w-[85vw] sm:w-[300px] md:w-[350px] shrink-0 bg-surface/40 backdrop-blur-xl rounded-[2rem] shadow-glass hover:shadow-[0_8px_32px_rgba(14,165,233,0.2)] transition-all duration-300 overflow-hidden border border-border/50 group hover:-translate-y-2 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (idx % projects.items.length) * 0.1 }}
            >
              {/* Project Image */}
              <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-300 dark:from-slate-800 dark:to-slate-900 w-full relative overflow-hidden group">
                 {project.isProfessional && (
                   <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-red-600 to-rose-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg border border-red-400/50 backdrop-blur-md">
                     Professional
                   </div>
                 )}
                 {project.imgSrc && project.imgSrc !== '/project-placeholder.png' ? (
                   <img src={project.imgSrc} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                 ) : (
                   <div className="absolute inset-0 flex flex-col items-center justify-center text-textSecondary/50 font-bold group-hover:scale-110 transition-transform duration-700 ease-in-out bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
                      <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      <span>No Preview</span>
                   </div>
                 )}
                 {/* Glass overlay on image hover */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6 relative">
                <h3 className="font-extrabold text-xl text-textPrimary mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-textSecondary text-sm mb-5 line-clamp-2 h-10 font-light leading-relaxed">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs font-semibold text-textPrimary bg-background/50 backdrop-blur-md border border-border/50 px-3 py-1.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* 
                <div className="flex space-x-3">
                  <a href="#" className="flex-1 text-center py-2.5 rounded-xl border border-border/80 bg-surface/50 text-sm font-bold text-textPrimary hover:bg-background transition-colors flex items-center justify-center shadow-sm">
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                    Code
                  </a>
                  <a href={project.projectUrl || '#'} target={project.projectUrl ? "_blank" : undefined} rel={project.projectUrl ? "noopener noreferrer" : undefined} className="flex-1 text-center py-2.5 rounded-xl bg-gradient-to-r from-accent to-purple-600 text-white text-sm font-bold hover:shadow-[0_0_15px_rgba(14,165,233,0.4)] transition-all flex items-center justify-center">
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                    Demo
                  </a>
                </div>
                */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-center mt-12">
        <a href="/projects" className="bg-surface/50 backdrop-blur-md border border-border text-textPrimary hover:border-accent hover:text-accent px-8 py-3.5 rounded-full font-bold shadow-soft hover:shadow-glass transition-all flex items-center group">
          View All Projects
          <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
        </a>
      </div>

    </section>
  );
}
