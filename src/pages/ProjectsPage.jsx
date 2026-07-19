import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { content } from '../constants/content';

export default function ProjectsPage() {
  const allProjects = content.projects.items;
  const professionalProjects = allProjects.filter(p => p.isProfessional).map((p, idx) => ({ ...p, reverse: idx % 2 !== 0 }));
  const personalProjects = allProjects.filter(p => !p.isProfessional).map((p, idx) => ({ ...p, reverse: idx % 2 !== 0 }));

  return (
    <div className="w-full pt-32 min-h-screen">
      <section className="px-8 md:px-24 py-12 text-center">
        <motion.h1 
          className="text-5xl md:text-6xl font-bold mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          All Projects
        </motion.h1>
        <div className="w-[2px] h-16 bg-accent/20 mx-auto relative mb-12">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent"></div>
        </div>
      </section>

      <section className="px-8 md:px-24 py-12 bg-secondaryBg/30">
        <h2 className="text-3xl font-bold mb-16 flex items-center">
          <span className="w-8 h-[2px] bg-accent mr-4"></span> Professional & Company Projects
        </h2>
        <div className="space-y-32">
          {professionalProjects.map((project, idx) => (
            <div key={idx} className={`flex flex-col gap-12 items-center ${project.reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold mb-6">{project.title}</h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 rounded-full border border-textSecondary/30 text-sm text-textSecondary hover:border-accent transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-textSecondary leading-relaxed mb-8">
                  {project.desc}
                </p>
                <div className="flex items-center space-x-6">
                  {project.projectUrl ? (
                    <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="bg-accent hover:bg-accent/90 text-white px-6 py-2 rounded-sm text-sm font-medium transition-colors inline-block text-center">
                      View Demo
                    </a>
                  ) : (
                    <button className="bg-accent/50 cursor-not-allowed text-white px-6 py-2 rounded-sm text-sm font-medium transition-colors">
                      Demo Unavailable
                    </button>
                  )}
                </div>
              </div>
              <div className="w-full md:w-1/2 relative">
                <div className="absolute -inset-4 bg-accent/5 rounded-xl -z-10 blur-xl"></div>
                <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-background h-64 flex items-center justify-center relative">
                   {project.imgSrc && project.imgSrc !== '/project-placeholder.png' ? (
                     <img src={project.imgSrc} alt={project.title} className="w-full h-full object-cover opacity-80" />
                   ) : (
                     <div className="absolute inset-0 flex flex-col items-center justify-center text-textSecondary/50 font-bold bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
                        <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        <span>No Preview</span>
                     </div>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 md:px-24 py-24">
        <h2 className="text-3xl font-bold mb-16 flex items-center">
          <span className="w-8 h-[2px] bg-accent mr-4"></span> Personal & Freelance Projects
        </h2>
        <div className="space-y-32">
          {personalProjects.map((project, idx) => (
            <div key={idx} className={`flex flex-col gap-12 items-center ${project.reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold mb-6">{project.title}</h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 rounded-full border border-textSecondary/30 text-sm text-textSecondary hover:border-accent transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-textSecondary leading-relaxed mb-8">
                  {project.desc}
                </p>
                <div className="flex items-center space-x-6">
                  <button className="bg-accent hover:bg-accent/90 text-white px-6 py-2 rounded-sm text-sm font-medium transition-colors">
                    View Github
                  </button>
                  <a href="#" className="flex items-center text-textSecondary hover:text-white transition-colors text-sm font-medium uppercase tracking-wide">
                    View project <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </div>
              <div className="w-full md:w-1/2 relative">
                <div className="absolute -inset-4 bg-accent/5 rounded-xl -z-10 blur-xl"></div>
                <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-background h-64 flex items-center justify-center relative">
                   {project.imgSrc && project.imgSrc !== '/project-placeholder.png' ? (
                     <img src={project.imgSrc} alt={project.title} className="w-full h-full object-cover opacity-80" />
                   ) : (
                     <div className="absolute inset-0 flex flex-col items-center justify-center text-textSecondary/50 font-bold bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
                        <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        <span>No Preview</span>
                     </div>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
