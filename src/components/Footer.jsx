import { content } from '../constants/content';

export default function Footer() {
  const { socials, text } = content.footer;
  return (
    <footer className="w-full bg-surface/30 backdrop-blur-md py-12 px-8 flex flex-col items-center border-t border-border/50 mt-12 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
      
      <div className="flex space-x-6 mb-6">
        {socials.map((social, idx) => (
          <a 
            key={idx} 
            href={social.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center text-textSecondary hover:text-accent hover:border-accent border border-border/50 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:-translate-y-1"
          >
            <social.icon className="w-5 h-5" />
          </a>
        ))}
      </div>
      <div className="flex items-center space-x-6 mb-8 text-sm font-bold text-textSecondary">
        <a href="#home" className="hover:text-accent transition-colors">Home</a>
        <a href="#about" className="hover:text-accent transition-colors">About</a>
        <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
        <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
        <a href="#contacts" className="hover:text-accent transition-colors">Contact</a>
      </div>
      <p className="text-textSecondary text-sm font-medium tracking-wide">{text}</p>
    </footer>
  );
}
