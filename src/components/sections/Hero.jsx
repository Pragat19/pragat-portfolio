import { content } from '../../constants/content';
import { motion } from 'framer-motion';
import { SiFlutter, SiLaravel, SiReact } from 'react-icons/si';

export default function Hero() {
  const { hero } = content;

  return (
    <section id="home" className="relative pt-32 pb-4 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[90vh] overflow-hidden">
      
      {/* Decorative background blur */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent opacity-20 rounded-full blur-[100px] -z-10 mix-blend-screen animate-pulse-slow"></div>
      
      <div className="w-full md:w-1/2 z-10 text-center md:text-left pt-12 md:pt-0">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center md:justify-start space-x-4 mb-6"
        >
          {hero.socials.map((social, idx) => (
            <a key={idx} href={social.link} target="_blank" rel="noopener noreferrer" className={`p-3 bg-surface/70 backdrop-blur-md border border-border rounded-full shadow-glass hover:shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:-translate-y-1 transition-all duration-300 ${social.color}`}>
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-textPrimary leading-[1.1] tracking-tight">
            {hero.greeting} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500 mt-2 block">{hero.name}</span>
          </h1>
          
          <p className="text-textSecondary text-lg md:text-xl mb-10 leading-relaxed max-w-xl mx-auto md:mx-0 font-light">
            {hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="/Pragat Resume.pdf" download="Pragat_Patel_CV.pdf" className="w-full sm:w-auto bg-gradient-to-r from-accent to-purple-600 hover:from-accentHover hover:to-purple-700 text-white px-8 py-3.5 rounded-full font-bold shadow-[0_0_20px_rgba(14,165,233,0.4)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] transition-all hover:-translate-y-1 flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              {hero.buttons.primary}
            </a>
            <a href="#contacts" className="w-full sm:w-auto border-2 border-border/50 bg-surface/50 backdrop-blur-md text-textPrimary hover:border-accent hover:text-accent px-8 py-3.5 rounded-full font-bold transition-all hover:-translate-y-1 text-center flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              {hero.buttons.secondary}
            </a>
          </div>
        </motion.div>
      </div>

      <div className="w-full md:w-1/2 relative flex justify-center mt-16 md:mt-0 z-10">
        <motion.div 
          className="relative w-full max-w-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-radial opacity-40 rounded-full scale-125 blur-xl -z-10 animate-pulse-slow"></div>
          
          {/* The main illustration/portrait */}
          <div className="relative w-[90vw] max-w-[320px] sm:max-w-[450px] h-[350px] sm:h-[550px] mx-auto flex justify-center items-end mt-8">
            
            <img src="/pragat_3d_avatar_transparent.png" alt="3D Professional Avatar" className="h-full w-auto scale-100 sm:scale-125 object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.4)] relative z-10 hover:scale-110 sm:hover:scale-125 transition-transform duration-500" />
            
            {/* Floating badges around the image with glassmorphism */}
            <div className="absolute top-20 left-0 sm:left-4 bg-surface/60 backdrop-blur-lg border border-border/50 p-4 rounded-2xl shadow-glass rotate-[-10deg] z-20 animate-bounce-slow">
              <span className="text-xl font-bold text-accent">Hi 👋</span>
            </div>
            
            <div className="absolute top-1/3 right-0 sm:right-8 bg-surface/60 backdrop-blur-lg border border-border/50 p-4 rounded-2xl shadow-glass rotate-[15deg] z-20 hover:scale-110 transition-transform delay-100 animate-bounce-slow" style={{ animationDelay: '1s' }}>
              <SiReact className="w-10 h-10 text-blue-400" />
            </div>
            
            <div className="absolute bottom-32 right-2 sm:right-12 bg-surface/60 backdrop-blur-lg border border-border/50 p-4 rounded-2xl shadow-glass rotate-[-5deg] z-20 hover:scale-110 transition-transform delay-200 animate-bounce-slow" style={{ animationDelay: '2s' }}>
              <SiLaravel className="w-10 h-10 text-red-500" />
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
