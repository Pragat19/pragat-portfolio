import { FaGithub, FaLinkedin, FaInstagram, FaDatabase, FaAws, FaFigma, FaLinkedinIn } from 'react-icons/fa';
import { SiLaravel, SiReact, SiFirebase, SiFlutter, SiMongodb } from 'react-icons/si';

export const content = {
  hero: {
    greeting: "Hi, I'm",
    name: "Pragat Patel", 
    description: "I build web and mobile applications with Laravel, Flutter, and React. My work spans backend APIs, responsive interfaces, and cross-platform mobile features.",
    buttons: {
      primary: "Download CV",
      secondary: "Contact Me"
    },
    socials: [
      { icon: FaInstagram, link: "https://www.instagram.com/mr_pragat_19?igsh=MW1kNzV4N3drN3k2Zw==", color: "text-pink-500" },
      { icon: FaGithub, link: "https://github.com/Pragat19", color: "text-gray-800" },
      { icon: FaLinkedinIn, link: "https://www.linkedin.com/in/pragat-patel-3496aa228", color: "text-blue-600" }
    ]
  },
  about: {
    title: "About Me",
    description: "I’m a full stack developer with experience building business applications and mobile products. I focus on reliable APIs, maintainable database design, and interfaces that make everyday tasks easier.",
    stats: [
      { value: "3", label: "Education" },
      { value: "2+", label: "Years Experience" },
      { value: "10+", label: "Projects Completed" }
    ],
  },
  skills: {
    title: "My Skills",
    subtitle: "Technologies and tools I use across web and mobile development.",
    items: [
      { name: "laravel", icon: SiLaravel, proficiency: "90%", color: "text-red-500", barColor: "bg-red-500" },
      { name: "React", icon: SiReact, proficiency: "85%", color: "text-blue-500", barColor: "bg-blue-500" },
      { name: "Flutter", icon: SiFlutter, proficiency: "80%", color: "text-blue-400", barColor: "bg-blue-400" },
      { name: "SQL Server", icon: FaDatabase, proficiency: "95%", color: "text-red-600", barColor: "bg-red-600" },
      { name: "Firebase", icon: SiFirebase, proficiency: "80%", color: "text-yellow-500", barColor: "bg-yellow-500" },
      { name: "Mongo DB", icon: SiMongodb, proficiency: "80%", color: "text-green-500", barColor: "bg-green-500" },
      { name: "AWS S3", icon: FaAws, proficiency: "85%", color: "text-orange-500", barColor: "bg-orange-500" },
      { name: "Figma", icon: FaFigma, proficiency: "90%", color: "text-pink-500", barColor: "bg-pink-500" }
    ]
  },
  projects: {
    title: "My Projects",
    subtitle: "Web and mobile applications from professional and personal work.",
    items: [
      {
        title: 'GECPL ERP System',
        desc: 'An ERP platform for GEC Palanpur that digitizes college paperwork and manages student records. Contributed to the React frontend, Laravel APIs, and SQL data operations.',
        tags: ['React JS', 'Laravel', 'SQL', 'Hostinger'],
        imgSrc: '/gecpl-erp-hero.jpg',
        previewType: 'website',
        projectUrl: 'https://erp.gecpalanpur.com',
        isProfessional: true
      },
      {
        title: 'Society Konnect',
        desc: 'Designed and implemented RESTful APIs for flutter application. Implemented authentication, authorization, role-based access control, notification service, with multi-tenant database structure using Laravel.',
        tags: ['Laravel', 'REST API', 'Flutter', 'Role-based Access'],
        imgSrc: '/societykonnect_app.png',
        isProfessional: true
      },
      {
        title: 'SplitMate',
        desc: 'An expense management application to create groups and split bills with friends. Developed backend features, implemented RESTful APIs, and maintained scalable database architectures for OCEANBIT Solution Pvt. Ltd.',
        tags: ['Laravel', 'MySQL', 'REST API'],
        imgSrc: '/splitmate_app.png',
        isProfessional: true
      },
      {
        title: 'Inventory Management',
        desc: 'Responsive ERP system to manage inventory through a website to track products, update/manage financial status, and real-time tracking of staff or assets.',
        tags: ['React JS', 'Laravel', 'Hostinger', 'REST API'],
        imgSrc: '/inventory_web.png',
        projectUrl: 'https://odoo-core-inventory.gecpalanpur.com/',
        isProfessional: true
      },
      {
        title: 'StrokeHeal',
        desc: 'A responsive virtual platform bridging physiotherapists and stroke patients. Features include consultations, reminders, reports, and nearby clinics integration with Google Sign-in and Firestore.',
        tags: ['Flutter', 'Firebase', 'Google Sign-in'],
        imgSrc: '/strokeheal_app.png'
      },
      {
        title: 'StyleON / E-Commerce Mobile App',
        desc: 'Responsive E-commerce mobile platform with Firebase and API integration for authentication and managing products and orders.',
        tags: ['Flutter', 'Firebase', 'REST API', 'Dart'],
        imgSrc: '/styleon_app.png'
      },
      {
        title: 'RK Auto Consult',
        desc: 'A business app for automobile consultancy services with integrated backend and data management.',
        tags: ['Flutter', 'Mobile App', 'Backend', 'Business'],
        imgSrc: '/rkauto_app.png'
      },
      {
        title: 'SHEMA',
        desc: 'Full Stack E-Commerce website to manage products and orders by Admin through Admin Panel and users can buy products.',
        tags: ['MongoDB', 'Express', 'React', 'Node.js'],
        imgSrc: '/shema_web.png'
      }
    ]
  },
  contact: {
    title: "Get In Touch",
    subtitle: "Let's discuss your project",
    button: "Send Message",
    formFields: [
      { name: "firstName", placeholder: "First Name", type: "text", width: "half" },
      { name: "lastName", placeholder: "Last Name", type: "text", width: "half" },
      { name: "email", placeholder: "Email Address", type: "email", width: "full" },
      { name: "phone", placeholder: "Phone Number", type: "tel", width: "full" },
      { name: "message", placeholder: "Your Message", type: "textarea", width: "full" }
    ]
  },
  experience: {
    title: "Experience",
    items: [
      {
        title: "Full Stack Developer",
        company: "Reliable Solution",
        duration: "Nov 2026 - Present",
        points: [
          "Develop full-stack features for web and mobile applications.",
          "Build Flutter screens and connect them to backend services.",
          "Create Laravel APIs and manage application data."
        ]
      },
      {
        title: "Full Stack Developer",
        company: "Oceanbit Solution Pvt. Ltd.",
        duration: "Jan 2024 - Oct 2026",
        points: [
          "Developed full-stack applications for business and ERP systems.",
          "Worked on Flutter mobile features and API integration.",
          "Built Laravel APIs with MySQL and access controls.",
          "Developed responsive interfaces using React JS."
        ]
      },
      {
        title: "Flutter Developer (INTERN)",
        company: "Sridix Technology",
        duration: "JUL 2023 - SEP 2023",
        points: [
          "Gained hands-on experience in Flutter SDK.",
          "Learned front-end & back-end development for mobile applications.",
          "Created a fully functional E-Commerce Mobile Application with product listing, shopping cart, and order placement system."
        ]
      }
    ]
  },
  education: {
    title: "Education",
    items: [
      { 
        degree: "B.E in Computer Engineering",
        institution: "GEC Palanpur | GTU",
        duration: "2024 - 2027",
        score: "CGPA: 7.91 / 10.0"
      },
      { 
        degree: "Diploma in IT Engineering",
        institution: "SSGP Surat | GTU",
        duration: "Graduated 2024",
        score: "GPA: 9.30 / 10.0"
      },
      { 
        degree: "10th Grade",
        institution: "New Model High School | GSHE Board",
        duration: "Passout 2021",
        score: "Percentile: 92.73"
      }
    ]
  },
  footer: {
    text: "© 2026 Made with by Pragat. All rights reserved.",
    socials: [
      { icon: FaGithub, link: "https://github.com/Pragat19" },
      { icon: FaLinkedin, link: "https://www.linkedin.com/in/pragat-patel-3496aa228" },
      { icon: FaInstagram, link: "https://www.instagram.com/mr_pragat_19?igsh=MW1kNzV4N3drN3k2Zw==" }
    ]
  }
};
