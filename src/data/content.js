import { 
    FaInstagram, FaWhatsapp, FaGithub, FaLinkedinIn, 
    FaCode, FaMobileAlt, FaServer, FaPaintBrush,
    FaDatabase, FaCloud, FaShieldAlt, FaRocket
  } from "react-icons/fa";
  import { SiReact, SiNextdotjs, SiTailwindcss, SiFirebase, SiPhp, SiMysql } from "react-icons/si";
  
  export const NAV_ITEMS = [
    { id: "inicio", label: "Inicio", icon: FaCode },
    { id: "proyectos", label: "Proyectos", icon: FaRocket },
    { id: "servicios", label: "Servicios", icon: FaServer },
    { id: "skills", label: "Skills", icon: FaPaintBrush },
    { id: "contacto", label: "Contacto", icon: FaWhatsapp },
  ];
  
  export const HERO = {
    name: "Aarón Moreno",
    role: "Desarrollador de Software",
    subtitle: "Ingeniero en formación · TSU en Informática",
    tagline: "Transformo ideas en experiencias digitales que impulsan negocios.",
    cta1: "Ver Proyectos",
    cta2: "Hablemos",
  };
  
  export const PROJECTS = [
    {
      title: "Sushi Poke",
      description: "Plataforma web de pedidos en línea para restaurante de sushi en Maracay. Sistema completo con carrito, pagos en divisas y gestión de menú.",
      tech: ["React", "Tailwind", "Firebase"],
      url: "https://sushipoke.vercel.app",
      category: "E-commerce",
      featured: true,
      gradient: "from-ocean-500 to-ocean-300",
    },
    {
      title: "MG Alpha Block",
      description: "Plataforma educativa comunitaria para enseñanza de trading. Sistema de mentorías, cursos y análisis de mercado en tiempo real.",
      tech: ["React", "Node.js", "MongoDB"],
      url: "https://mg-alpha-block.vercel.app",
      category: "EdTech · Beta",
      featured: true,
      gradient: "from-ocean-700 to-ocean-500",
      badge: "En desarrollo",
    },
    {
      title: "Noratsu Web",
      description: "Landing page de servicios de desarrollo web. Diseño moderno con enfoque en conversión y experiencia de usuario.",
      tech: ["HTML", "CSS", "JavaScript"],
      url: "https://noratsu15.github.io/AaronWeb/aaron_web/",
      category: "Landing",
      featured: false,
      gradient: "from-ocean-300 to-ocean-100",
    },
  ];
  
  export const SERVICES = [
    {
      icon: FaCode,
      title: "Desarrollo Web",
      description: "Sitios web modernos, rápidos y optimizados para conversión. Desde landing pages hasta aplicaciones complejas.",
      features: ["React & Next.js", "Tailwind CSS", "SEO Optimizado"],
    },
    {
      icon: FaMobileAlt,
      title: "Aplicaciones Web",
      description: "Plataformas interactivas con sistemas de gestión, pagos y automatización de procesos.",
      features: ["Dashboards", "E-commerce", "SaaS"],
    },
    {
      icon: FaServer,
      title: "Backend & APIs",
      description: "Arquitectura robusta, bases de datos escalables y APIs seguras para tu producto digital.",
      features: ["Node.js", "Firebase", "PHP"],
    },
    {
      icon: FaRocket,
      title: "Landing Pages",
      description: "Páginas de alto impacto diseñadas para captar clientes y convertir visitantes en ventas.",
      features: ["UI/UX", "Copywriting", "A/B Testing"],
    },
  ];
  
  export const SKILLS = [
    { icon: SiReact, name: "React", level: 90 },
    { icon: SiNextdotjs, name: "Next.js", level: 85 },
    { icon: SiTailwindcss, name: "Tailwind", level: 95 },
    { icon: SiPhp, name: "PHP", level: 80 },
    { icon: SiFirebase, name: "Firebase", level: 85 },
    { icon: SiMysql, name: "MySQL", level: 75 },
  ];
  
  export const CONTACT = {
    email: "noratsutech@gmail.com",
    whatsapp: "+58414414939587",
    whatsappDisplay: "+58 414 414 939587",
    instagram: "noratsu_tech",
    instagramUrl: "https://www.instagram.com/noratsu_tech/",
    location: "Maracay, Venezuela",
  };
  
  export const STATS = [
    { value: "3+", label: "Proyectos" },
    { value: "100%", label: "Compromiso" },
    { value: "24/7", label: "Disponibilidad" },
    { value: "∞", label: "Ideas" },
  ];