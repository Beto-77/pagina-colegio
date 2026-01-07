// Configuración del Colegio
export const SITE_CONFIG = {
  name: 'C.E.A. Nuestra Señora de La Paz III',
  shortName: 'C.E.A. III',
  tagline: 'Educación de Calidad para un Futuro Brillante',
  description: 'Institución educativa comprometida con la excelencia académica y el desarrollo integral de nuestros estudiantes.',
  
  // Colores
  colors: {
    primary: '#6b1b47',      // Guindo
    primaryLight: '#8b2d5f',
    primaryDark: '#4a0f31',
    secondary: '#ffffff',    // Blanco
    accent: '#f8f9fa',
  },

  // Contacto
  contact: {
    email: 'info@colegio.edu',
    admissions: 'admisiones@colegio.edu',
    phone: '+1 (555) 123-4567',
    address: 'Avenida Principal 123',
    city: 'Ciudad, País',
    hours: 'Lunes a Viernes: 7:30 AM - 5:00 PM',
  },

  // Redes Sociales
  social: {
    facebook: 'https://facebook.com/colegio',
    twitter: 'https://twitter.com/colegio',
    instagram: 'https://instagram.com/colegio',
    linkedin: 'https://linkedin.com/company/colegio',
  },

  // Información General
  stats: {
    founded: 1999,
    students: 2500,
    teachers: 150,
    approvalRate: 95,
  },

  // Programas Académicos
  programs: [
    {
      id: 1,
      nombre: 'Educación Primaria',
      duracion: '6 años',
      descripcion: 'Formación integral en áreas fundamentales: lenguaje, matemáticas, ciencias y artes.',
      materias: ['Matemáticas', 'Lenguaje', 'Ciencias', 'Educación Física', 'Artes'],
      requisitos: 'Educación Inicial completada'
    },
    {
      id: 2,
      nombre: 'Educación Secundaria - Ciencias',
      duracion: '4 años',
      descripcion: 'Énfasis en ciencias naturales, físicas y matemáticas avanzadas.',
      materias: ['Física', 'Química', 'Biología', 'Matemáticas Avanzadas', 'Computación'],
      requisitos: 'Educación Primaria completada'
    },
    {
      id: 3,
      nombre: 'Educación Secundaria - Letras',
      duracion: '4 años',
      descripcion: 'Formación humanística con énfasis en lenguas, historia y ciencias sociales.',
      materias: ['Literatura', 'Historia', 'Geografía', 'Idiomas', 'Ciencias Sociales'],
      requisitos: 'Educación Primaria completada'
    },
    {
      id: 4,
      nombre: 'Técnico en Informática',
      duracion: '3 años',
      descripcion: 'Formación técnica en programación, bases de datos y desarrollo web.',
      materias: ['Programación', 'Bases de Datos', 'Desarrollo Web', 'Redes', 'Seguridad'],
      requisitos: 'Educación Secundaria completa'
    },
    {
      id: 5,
      nombre: 'Técnico en Administración',
      duracion: '3 años',
      descripcion: 'Preparación para gestión empresarial, contabilidad y recursos humanos.',
      materias: ['Contabilidad', 'Gestión Empresarial', 'RR.HH.', 'Marketing', 'Finanzas'],
      requisitos: 'Educación Secundaria completa'
    },
    {
      id: 6,
      nombre: 'Técnico en Electricidad',
      duracion: '3 años',
      descripcion: 'Formación en instalaciones eléctricas, mantenimiento y energías renovables.',
      materias: ['Instalaciones Eléctricas', 'Electrónica', 'Energías Renovables', 'Automatización'],
      requisitos: 'Educación Secundaria completa'
    }
  ],

  // Personal Administrativo
  staff: [
    {
      id: 1,
      nombre: 'Dra. María García',
      cargo: 'Rectora',
      bio: 'Directora con 20 años de experiencia en educación de calidad.',
      emoji: '👩‍💼'
    },
    {
      id: 2,
      nombre: 'Ing. Carlos López',
      cargo: 'Vicerrector Académico',
      bio: 'Especialista en innovación educativa y desarrollo curricular.',
      emoji: '👨‍💼'
    },
    {
      id: 3,
      nombre: 'Lic. Patricia Rodríguez',
      cargo: 'Secretaria General',
      bio: 'Gestión administrativa y coordinación institucional.',
      emoji: '👩‍💼'
    },
    {
      id: 4,
      nombre: 'Ps. David Martínez',
      cargo: 'Director de Bienestar Estudiantil',
      bio: 'Psicólogo especializado en desarrollo integral del estudiante.',
      emoji: '👨‍⚕️'
    },
    {
      id: 5,
      nombre: 'Ing. Ana Fernández',
      cargo: 'Directora de Tecnología',
      bio: 'Coordinadora de sistemas e infraestructura tecnológica.',
      emoji: '👩‍💻'
    },
    {
      id: 6,
      nombre: 'Prof. Roberto Morales',
      cargo: 'Director de Educación Física',
      bio: 'Coordinador de programas deportivos y recreativos.',
      emoji: '👨‍🏫'
    }
  ]
};

export default SITE_CONFIG;
