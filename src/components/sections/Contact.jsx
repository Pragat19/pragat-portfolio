import { content } from '../../constants/content';
import { motion } from 'framer-motion';

export default function Contact() {
  const { contact } = content;

  return (
    <section id="contacts" className="pt-0 pb-16 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative">
      
      {/* Background ambient light */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/10 blur-[120px] rounded-full -z-10"></div>
      
      {/* Illustration Side */}
      <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1 relative">
        <motion.div 
          className="relative w-full max-w-md"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative shapes */}
          <div className="absolute inset-0 bg-accent/20 opacity-50 transform rotate-12 scale-110 rounded-[3rem] -z-10 blur-2xl animate-pulse-slow"></div>
          
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 mx-auto">
             <div className="w-full h-full overflow-hidden flex items-end justify-center rounded-[3rem] border border-surface/50 backdrop-blur-sm shadow-[0_0_30px_rgba(14,165,233,0.15)] bg-surface/20">
                <img src="/male-avatar.png" alt="Contact Portrait" className="w-[120%] h-auto object-cover object-bottom drop-shadow-2xl hover:scale-105 transition-transform duration-700" />
             </div>
             
             {/* Floating badge */}
             <div className="absolute top-1/4 right-[-20px] bg-surface/80 backdrop-blur-xl p-4 rounded-2xl shadow-[0_0_20px_rgba(14,165,233,0.3)] flex items-center justify-center animate-bounce-slow border border-border/50">
               <span className="text-3xl">💬</span>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Form Side */}
      <div className="w-full md:w-1/2 order-1 md:order-2">
        <div className="text-center md:text-left mb-10">
          <motion.h2 
            className="text-4xl md:text-5xl font-black text-textPrimary mb-3 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {contact.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">{contact.title.split(' ').slice(1).join(' ')}</span>
          </motion.h2>
          <motion.p 
            className="text-textSecondary text-lg font-light"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {contact.subtitle}
          </motion.p>
        </div>

        <motion.form 
          action="https://formsubmit.co/pragatpatel1908@gmail.com"
          method="POST"
          className="bg-surface/40 backdrop-blur-xl p-8 sm:p-10 rounded-[2rem] shadow-glass border border-border/50 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* FormSubmit Configuration */}
          <input type="hidden" name="_subject" value="New Contact Message from Portfolio!" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value={typeof window !== 'undefined' ? window.location.origin : ''} />
          
          {/* Subtle gradient inside form */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-accent/5 to-transparent pointer-events-none"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 relative z-10">
            <input 
              type="text" 
              name={contact.formFields[0].name}
              placeholder={contact.formFields[0].placeholder} 
              required
              className="bg-background/80 backdrop-blur-md px-6 py-4 rounded-xl border border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none w-full text-sm font-medium text-textPrimary placeholder:text-textSecondary/70 transition-all shadow-sm"
            />
            <input 
              type="text" 
              name={contact.formFields[1].name}
              placeholder={contact.formFields[1].placeholder} 
              required
              className="bg-background/80 backdrop-blur-md px-6 py-4 rounded-xl border border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none w-full text-sm font-medium text-textPrimary placeholder:text-textSecondary/70 transition-all shadow-sm"
            />
          </div>
          <div className="mb-6 relative z-10">
            <input 
              type="email" 
              name={contact.formFields[2].name}
              placeholder={contact.formFields[2].placeholder} 
              required
              className="bg-background/80 backdrop-blur-md px-6 py-4 rounded-xl border border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none w-full text-sm font-medium text-textPrimary placeholder:text-textSecondary/70 transition-all shadow-sm"
            />
          </div>
          <div className="mb-6 relative z-10">
            <input 
              type="tel" 
              name={contact.formFields[3].name}
              placeholder={contact.formFields[3].placeholder} 
              className="bg-background/80 backdrop-blur-md px-6 py-4 rounded-xl border border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none w-full text-sm font-medium text-textPrimary placeholder:text-textSecondary/70 transition-all shadow-sm"
              onInput={(e) => { e.target.value = e.target.value.replace(/[^0-9]/g, ''); }}
            />
          </div>
          <div className="mb-8 relative z-10">
            <textarea 
              name={contact.formFields[4].name}
              placeholder={contact.formFields[4].placeholder} 
              required
              rows="4"
              className="bg-background/80 backdrop-blur-md px-6 py-4 rounded-xl border border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none w-full text-sm font-medium text-textPrimary placeholder:text-textSecondary/70 resize-none transition-all shadow-sm"
            ></textarea>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-accent to-purple-600 hover:from-accentHover hover:to-purple-700 text-white py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(14,165,233,0.4)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] transition-all hover:-translate-y-1 relative z-10">
            {contact.button}
          </button>
        </motion.form>
      </div>

    </section>
  );
}
