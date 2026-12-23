/**
 * Fuente única de los datos personales. La usan la portada, la ficha para
 * reclutadores, el contacto, la página /cv y los datos estructurados:
 * se cambia aquí y cambia en todas partes.
 */
export const profile = {
  name: "Miller Rivera",
  role: "Desarrollador fullstack",
  location: "Colombia",
  timezone: "UTC−5",
  email: "devmiller25@gmail.com",
  whatsapp: "573144295049",
  whatsappLabel: "+57 314 429 5049",
  github: "https://github.com/millerbermeo",
  linkedin: "https://www.linkedin.com/in/miller-rivera/",
  site: "https://millerbermeo.com",
  /** PDF generado a partir de la página /cv (ver README). */
  cv: "/cv-miller-rivera.pdf",
  /** Resumen para buscadores y tarjetas sociales (hasta 160 caracteres: el resto se corta). */
  description:
    "Desarrollador fullstack en Colombia: 4 años de experiencia, 3 con sistemas en producción. SaaS, apps móviles e IA con TypeScript, NestJS, React y PostgreSQL.",
  /** Perfil del CV. */
  summary:
    "Desarrollador fullstack con 4 años de experiencia, 3 con sistemas en producción. Trabajo sobre todo en backend y fullstack con TypeScript, NestJS, React, React Native y PostgreSQL: puntos de venta, créditos, domicilios y plataformas SaaS multiempresa. Integro IA en los productos (OpenAI, Claude, WhatsApp Business API) y en mi forma de trabajar, con agentes que escriben, prueban y revisan código.",
} as const;

/** Enlace de correo con asunto, para que el mensaje llegue ya identificado. */
export const mailto = (subject: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

export const whatsappLink = (text: string) =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

/** Lo que un reclutador necesita para descartar o avanzar. */
export const facts = [
  { term: "Puesto", detail: "Fullstack o backend" },
  { term: "Experiencia", detail: "4 años, 3 con sistemas en producción" },
  { term: "Stack principal", detail: "TypeScript, NestJS, React, React Native, PostgreSQL" },
  { term: "IA", detail: "OpenAI, Claude, agentes y MCP" },
  { term: "Ubicación", detail: `${profile.location} (${profile.timezone})` },
  { term: "Formación", detail: "Ingeniería de Software en curso, tecnólogo del SENA" },
  { term: "Reconocimientos", detail: "WorldSkills y Senasoft" },
  { term: "Respuesta", detail: "En menos de 24 horas" },
] as const;

export interface Job {
  role: string;
  /** Empresa o, si no se publica, el producto en el que trabajó. */
  place: string;
  note?: string;
  from: string;
  to: string;
  points: string[];
  stack?: string[];
}

export const experience: Job[] = [
  {
    role: "Desarrollador de software",
    place: "Desarrollo G",
    note: "Empresa de tecnología, soluciones a medida",
    from: "2023",
    to: "Actualidad",
    points: [
      "Plataformas SaaS y puntos de venta multiempresa en producción, con hasta un 60 % menos de tiempo de gestión operativa para los negocios que las adoptaron.",
      "Atención al cliente automatizada con IA (OpenAI y Claude) sobre WhatsApp Business API: más del 70 % de las consultas frecuentes se resuelven sin intervención humana.",
      "Domicilios con asignación inteligente: asignar un pedido pasó de minutos a segundos, con trazabilidad completa.",
      "App Android de domicilios publicada en Google Play, hecha con React Native y Expo.",
      "Trabajo de punta a punta: arquitectura, backend, frontend, móvil y despliegue en Linux con Docker y AWS.",
    ],
  },
  {
    role: "Desarrollador frontend",
    place: "Chat en tiempo real",
    from: "2023",
    to: "2024",
    points: [
      "Aplicación web de chat en tiempo real integrada con la API de WhatsApp, para que un equipo converse con sus clientes.",
      "Interfaz y rendimiento de la aplicación.",
    ],
    stack: ["React", "Tailwind CSS", "WhatsApp API"],
  },
  {
    role: "Desarrollador fullstack",
    place: "Sistema de gestión de residuos",
    from: "2022",
    to: "2024",
    points: [
      "Sistema que cubre el proceso completo, de la recolección a la disposición final, con trazabilidad y control de cada paso.",
    ],
    stack: ["React", "Tailwind CSS", "Next UI", "Node.js", "Express"],
  },
];

export interface Study {
  title: string;
  /** TODO(miller): añadir aquí el nombre de la universidad en la carrera en curso. */
  place: string;
  period: string;
  current?: boolean;
}

export const education: Study[] = [
  {
    title: "Ingeniería de Software",
    place: "Formación universitaria",
    period: "2025, en curso",
    current: true,
  },
  {
    title: "Tecnólogo en Análisis y Desarrollo de Software",
    place: "SENA",
    period: "2022 a 2024",
  },
  {
    title: "Certificado en Programación",
    place: "Microsoft",
    period: "2024",
  },
  {
    title: "Técnico en Sistemas",
    place: "Politécnico Americano",
    period: "2020 a 2021",
  },
];

export const courses =
  "Desarrollo web, JavaScript y Node.js, bases de datos, Python y APIs";

export const awards = [
  {
    title: "WorldSkills",
    detail: "Competidor en tecnologías web: desarrollo y diseño de interfaces.",
  },
  {
    title: "Senasoft",
    detail: "Participante en las competencias de software del SENA.",
  },
  {
    title: "Monitor en el SENA",
    detail: "Soporte técnico y académico a compañeros durante la formación.",
  },
] as const;

/** En qué puede entrar a un equipo o a un proyecto. */
export const areas = [
  {
    title: "Backend y APIs",
    detail:
      "APIs REST con Node.js y NestJS o Python y FastAPI, documentadas, con principios SOLID y pensadas para producción.",
  },
  {
    title: "Plataformas SaaS",
    detail:
      "Sistemas web multiempresa de la arquitectura al despliegue: puntos de venta, paneles administrativos y gestión.",
  },
  {
    title: "IA en procesos",
    detail:
      "Modelos de OpenAI y Claude dentro de la operación: automatizar tareas repetitivas, clasificar información y responder.",
  },
  {
    title: "Chatbots e integraciones",
    detail:
      "Flujos conversacionales sobre WhatsApp Business API, conectados a los sistemas que el negocio ya usa.",
  },
  {
    title: "Apps móviles",
    detail:
      "React Native y Expo, del prototipo a Google Play, con compilaciones y entregas gestionadas en EAS.",
  },
] as const;

export interface StackGroup {
  label: string;
  items: string[];
}

/**
 * Tecnologías por área. La sección Stack resalta y enlaza por sí sola las que
 * aparecen en el `stack` de algún proyecto visible.
 */
export const stack: StackGroup[] = [
  { label: "Lenguajes", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  {
    label: "Backend",
    items: ["Node.js", "NestJS", "Socket.io", "Express", "FastAPI", "Flask"],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Tailwind CSS",
      "Astro",
      "TanStack Query",
      "Zustand",
      "HeroUI",
      "Next.js",
      "shadcn/ui",
      "DaisyUI",
      "Bootstrap",
    ],
  },
  { label: "Móvil", items: ["React Native", "Expo", "EAS", "Google Play"] },
  { label: "Datos", items: ["PostgreSQL", "Prisma", "MySQL"] },
  {
    label: "Infraestructura",
    items: ["Docker", "Git", "GitHub", "Linux", "Ubuntu Server", "AWS"],
  },
  {
    label: "IA e integraciones",
    items: [
      "OpenAI API",
      "WhatsApp API",
      "MCP",
      "Agentes IA",
      "Stripe",
      "Google Maps API",
      "Claude API",
      "n8n",
    ],
  },
  {
    label: "Desarrollo con IA",
    items: ["Claude Code", "Subagentes", "Skills", "OpenCode", "Codex", "OpenClaw"],
  },
];
