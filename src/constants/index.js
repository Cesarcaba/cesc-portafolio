
import project1 from "../assets/projects/project-1.webp";
import project2 from "../assets/projects/project-2.webp";
import project3 from "../assets/projects/project-3.webp";
import project4 from "../assets/projects/project-4.webp";


export const HERO_CONTENT = `Soy un apasionado desarrollador full stack con una especial perfección para crear aplicaciones web robustas y escalables. Con 3 años de experiencia y práctica, he perfeccionado mis habilidades en tecnologías front-end como React y Next.js, Angular, HTML, CSS y JavaScript, así como en tecnologías back-end como Node.js, PostgreSQL y MongoDB. Mi objetivo es aprovechar mi experiencia para crear soluciones innovadoras que impulsen el crecimiento empresarial y ofrezcan experiencias de usuario excepcionales.`;

export const ABOUT_TEXT = `I am a dedicated and versatile full stack developer with a passion for creating efficient and user-friendly web applications. With 5 years of professional experience, I have worked with a variety of technologies, including React, Next.js, Node.js, MySQL, PostgreSQL, and MongoDB. My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;

export const EXPERIENCES = [
  {
    year: "2024 Octubre - Noviembre",
    role: "Front End Developer",
    company: "Mi Banco.",
    description: `Rediseño de aplicativo de registro de usuarios de Mi Banco, con JavaScript, React.js, html y css. Colaboré con las partes interesadas para definir los requisitos y los plazos del proyecto.`,
    technologies: ["Javascript", "React", "Next Js", "HTML", "CSS"],
  },
  {
    year: "2024 Abril - Agosto",
    role: "Frontend Developer",
    company: "Paqu",
    description: `Diseño Front End de aplicativo Paqu. diseñé Interfaces de usuario con Next.js y React. Colaboré estrechamente con desarrolladores backend para integrar componentes frontend con las API de Node.js. Implementé diseños adaptables y optimicé el rendimiento del frontend.`,
    technologies: ["HTML", "CSS", "React", "Javascript"],
  },
  {
    year: "2023 Octubre - Diciembre",
    role: "Full Stack Developer",
    company: "Museo Gráfico del Diario Oficial El Peruano. Editora Perú.",
    description: `Desarrollo de microservicio con JavaScript, React.js y Node.js. Diseñé e implementé APIs RESTful para la comunicación de datos. Colaboré con equipos multidisciplinarios para entregar productos de software de alta calidad a tiempo.`,
    technologies: ["Angular", "Javascript", "HTML", "CSS", "Bootstrap", "Postgres"],
  },
  {
    year: "2023 Marzo - Mayo",
    role: "Full Stack Developer",
    company: "Piscina de la Biblioteca Nacional del Perú",
    description: `Desarrollo de web informativa echo en React Javascript y Node.js. Diseñé e implementé mejoras en la interfas para la comunicación directa con el usuario. Colaboré con equipos de desarrollo para entregar el producto en producción.`,
    technologies: ["HTML", "CSS", "javascript", "Angular"],
  },
];

export const PROJECTS = [

  {
    title: "Registro Mi Banco App",
    image: project1,
    description:
      "Un aplicativo de registro y autenticación para usuarios de Mi Banco.",
    /* ---"A fully functional e-commerce website with features like product listing, shopping cart, and user authentication.",*/
    technologies: ["HTML", "CSS", "React", "Next.js", "Javascript"],
    pdf: "Ver detalle",
  },
  {
    title: "Paqu hecho a mano en Perú App",
    image: project2,
    description:
      "Una aplicación de compra, productos hecho a mano 100% Alpaca en Perú.",
    technologies: ["HTML", "CSS", "javascript", "React"],
  },
  {
    title: "Microservicio del Museo Gráfico El Peruano",
    image: project3,
    description:
      "Un microservicio de información y guía virtual para usuarios del Museo Gráfico El Peruano de Editora Perú.",
    technologies: ["HTML", "CSS", "javascript", "Angular", "Bootstrap", "Postgres"],
  },
  {
    title: "Piscina de la Biblioteca Nacional del Perú",
    image: project4,
    description:
      "Un sitio web de usuarios de la Piscina que muestra los cursos, beneficios e información en la enseñanza de la natación como principal deporte de esparcimiento.",
    technologies: ["HTML", "CSS", "javascript", "Angular"],
  },
];

export const CONTACT = {
  address: "Jr. Capitán Maximiliano Velarde 275, Santiago de Surco ",
  phoneNo: "WhatsApp +51 9934 404 50 ",
  email: "cescaballero2@gmail.com",
};
