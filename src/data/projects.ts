export type Copilot = "Claude Code" | "OpenCode" | "OpenClaw" | "Codex";

export interface Shot {
  /** Ruta relativa a src/assets/projects/. */
  src: string;
  /** Qué se ve: es el texto alternativo y el pie de la captura. */
  alt: string;
}

export interface Project {
  /** Dirección del caso: /proyectos/<slug>/. */
  slug: string;
  /** Nombre corto, para listas y enlaces. */
  name: string;
  /** Tipo de producto. */
  label: string;
  /** Qué es, en una línea. */
  title: string;
  /** Qué hace: resumen de la portada, del buscador y de la tarjeta social. */
  summary: string;
  problem: string;
  /** Cómo funciona, un punto por capacidad. */
  features: string[];
  result: string;
  /** Recorrido que resuelve el producto, en pasos de una o dos palabras. */
  flow?: string[];
  /** La primera es la portada. Sin capturas, la portada es el recorrido. */
  shots: Shot[];
  /** Capturas verticales de teléfono (la portada muestra las tres primeras). */
  mobile?: boolean;
  /** Por orden de importancia: la portada solo muestra las primeras. */
  stack: string[];
  deploy?: string;
  /** Aviso junto a la demo, por ejemplo si pide una cuenta. */
  deployNote?: string;
  github?: string;
  appId?: string;
  /** Color de marca del producto en canales RGB: tiñe su escenario. */
  tint: string;
  copilots: Copilot[];
  /** Se muestra con captura en la portada; el resto va en la lista compacta. */
  featured?: boolean;
  /** Si es true el proyecto no se muestra en el portafolio. */
  hidden?: boolean;
}

export const projects: Project[] = [
  {
    slug: "orderclic",
    name: "OrderClic",
    label: "SaaS de punto de venta",
    title: "OrderClic: punto de venta, caja e inventario en la nube",
    summary:
      "Reemplaza las hojas de cálculo de un negocio: vender, cuadrar la caja, controlar el inventario y ver los reportes en tiempo real.",
    problem:
      "Negocios que llevaban sus ventas en hojas de cálculo, sin control real del inventario, de la caja ni de los reportes.",
    features: [
      "Punto de venta, control de caja e inventario en un mismo sistema modular.",
      "Reportes en tiempo real de ingresos, egresos y métodos de pago.",
      "Roles de usuario para separar lo que ve y hace cada persona.",
      "Directorio público de negocios, ordenado por categorías.",
    ],
    result:
      "Hasta un 60 % menos de tiempo en gestión operativa para los negocios que adoptaron la plataforma.",
    flow: ["Venta", "Caja", "Inventario", "Reportes"],
    shots: [
      {
        src: "orderclic/img-3.png",
        alt: "Panel de OrderClic con ingresos, egresos y ventas por método de pago",
      },
      {
        src: "orderclic/img-4.png",
        alt: "Directorio público de negocios de OrderClic, por categorías",
      },
    ],
    stack: ["NestJS", "React", "PostgreSQL", "TypeScript", "Docker", "Node.js", "Tailwind CSS"],
    deploy: "https://orderclic.com/",
    tint: "36 118 143",
    copilots: ["OpenCode", "Claude Code"],
    featured: true,
  },
  {
    slug: "domik",
    name: "Domik",
    label: "SaaS de domicilios",
    title: "Domik: domicilios de punta a punta con WhatsApp e IA",
    summary:
      "El cliente pide por WhatsApp, la plataforma asigna al domiciliario y el pedido se sigue en el mapa hasta la entrega. Sirve a varias empresas a la vez.",
    problem:
      "Empresas de domicilios que gestionaban los pedidos a mano, sin comunicación en tiempo real con sus domiciliarios ni seguimiento de su ubicación.",
    features: [
      "Chatbot con IA que atiende al cliente por WhatsApp y confirma el pedido.",
      "Asignación inteligente de domiciliarios y panel de ofertas.",
      "Conexión en tiempo real con WebSockets y ubicación en vivo del domiciliario.",
      "Administración de rutas y panel de pedidos y ventas.",
      "Arquitectura multiempresa: varias empresas de domicilios en la misma plataforma.",
    ],
    result:
      "El domicilio avanza de punta a punta sin llamadas manuales, con comunicación inmediata entre cliente y domiciliario.",
    flow: ["Pedido", "Asignación", "Ruta", "Entrega"],
    shots: [
      {
        src: "delivery-saas/img-1.png",
        alt: "Pantalla de Domik para elegir el tipo de servicio",
      },
      {
        src: "delivery-saas/img-6.png",
        alt: "Panel de Domik con los pedidos y las ventas",
      },
      {
        src: "delivery-saas/img-5.png",
        alt: "Bandeja del chatbot de Domik confirmando un pedido por WhatsApp",
      },
      {
        src: "delivery-saas/img-2.png",
        alt: "Selección de la empresa que hará el domicilio",
      },
      {
        src: "delivery-saas/img-3.png",
        alt: "Empresas aliadas con servicio 24 horas",
      },
      {
        src: "delivery-saas/img-4.png",
        alt: "Servicios de Domik y los tres pasos para pedir",
      },
    ],
    stack: [
      "NestJS",
      "React",
      "PostgreSQL",
      "Socket.io",
      "WhatsApp API",
      "TypeScript",
      "Node.js",
      "React Native",
      "Google Maps API",
    ],
    github: "https://github.com/millerbermeo/delivery-saas",
    deploy: "https://delivery-saas.vercel.app/",
    tint: "205 61 48",
    copilots: ["OpenCode", "Claude Code", "OpenClaw", "Codex"],
    featured: true,
  },
  {
    slug: "domik-android",
    name: "Domik para Android",
    label: "App móvil en Google Play",
    title: "Domik para Android: pedir y seguir domicilios desde el teléfono",
    summary:
      "La app que usan clientes y domiciliarios: catálogo de comercios, carrito, seguimiento del pedido en vivo y notificaciones.",
    problem:
      "Clientes y domiciliarios sin una app nativa para pedir, recibir y seguir domicilios en tiempo real desde el teléfono.",
    features: [
      "Catálogo de comercios por categoría, carrito y pago del pedido.",
      "Seguimiento del pedido en vivo y notificaciones push.",
      "Chat con cierre automático por inactividad.",
      "Panel de administración, mapa, recorrido y turnos desde la misma app.",
      "Compilación y publicación gestionadas con EAS.",
    ],
    result: "En producción en Google Play, con uso real de clientes y domiciliarios.",
    flow: ["Catálogo", "Carrito", "Pedido", "Entrega"],
    shots: [
      { src: "mobile-domicilios/img-1.png", alt: "Inicio de la app de Domik" },
      { src: "mobile-domicilios/img-2.png", alt: "Locales por categoría" },
      { src: "mobile-domicilios/img-4.png", alt: "Panel de administración en el teléfono" },
      { src: "mobile-domicilios/img-3.png", alt: "Servicios disponibles" },
      { src: "mobile-domicilios/img-6.png", alt: "Menú con mapa, recorrido y turnos" },
      { src: "mobile-domicilios/img-5.png", alt: "Lista de conversaciones" },
      { src: "mobile-domicilios/img-7.png", alt: "Chat cerrado por inactividad" },
    ],
    mobile: true,
    stack: ["React Native", "Expo", "TypeScript", "EAS", "Google Play"],
    appId: "com.devmiller.domicilios",
    deploy: "https://play.google.com/store/apps/details?id=com.devmiller.domicilios",
    tint: "205 61 48",
    copilots: ["Claude Code", "OpenCode"],
    featured: true,
  },
  {
    slug: "ventas-creditos-motos",
    name: "Ventas y créditos de motos",
    label: "Sistema a medida",
    title: "Ventas y créditos para un concesionario de motos",
    summary:
      "Cotizar, estudiar el crédito, aprobarlo, facturar y entregar la moto en un solo sistema, con el rastro de cada paso.",
    problem:
      "Un concesionario que llevaba a mano cotizaciones y créditos (de contado, propios o de terceros), sin trazabilidad hasta la entrega ni control central de las aprobaciones.",
    features: [
      "Cotizaciones que comparan motos con su garantía y su seguro.",
      "Solicitud de crédito por pasos, con recolección de documentos.",
      "Flujo de aprobación con un agente a cargo según la etapa del proceso.",
      "Facturación y entrega del vehículo en el mismo sistema.",
      "Porcentajes, IVA y tarifas de seguros configurables.",
    ],
    result:
      "Cada venta financiada se sigue de la cotización a la entrega, con menos errores al aprobar créditos y más control administrativo.",
    flow: ["Cotización", "Crédito", "Aprobación", "Entrega"],
    shots: [
      {
        src: "software-motos/img-7.png",
        alt: "Cotización que compara dos motos con su garantía y su seguro",
      },
      {
        src: "software-motos/img-6.png",
        alt: "Solicitud de crédito en el paso 3 de 5",
      },
      {
        src: "software-motos/img-3.png",
        alt: "Panel del concesionario con el resumen de cotizaciones y créditos",
      },
    ],
    stack: ["NestJS", "React", "PostgreSQL", "TypeScript", "Node.js", "Tailwind CSS"],
    github: "https://github.com/millerbermeo/motosparatodos",
    deploy: "https://tuclick.vozipcolombia.net.co/login",
    deployNote: "pide cuenta",
    tint: "58 155 219",
    copilots: ["Claude Code", "OpenCode"],
    featured: true,
  },
  {
    slug: "odesk-agent",
    name: "Odesk Agent",
    label: "Agente de IA para desarrollo",
    title: "Odesk Agent: un agente de IA que lleva la tarea hasta el pull request",
    summary:
      "Toma una tarea del tablero, escribe el código, lo prueba en el navegador y en Android, y abre el pull request.",
    problem:
      "Coordinar tareas, repositorios, pruebas y credenciales desde herramientas separadas, sin que el agente de IA tenga contexto del proyecto ni reglas claras de trabajo.",
    features: [
      "Conectado por MCP a un tablero de tareas con criterios de aceptación.",
      "Git y GitHub integrados: ramas, commits, pull requests y CI.",
      "Pruebas automatizadas en el navegador y en dispositivos Android.",
      "Subagentes de revisión de código, QA, seguridad, arquitectura y UI/UX, con skills propias de cada proyecto.",
      "Gestión de las credenciales que necesita el agente para probar.",
    ],
    result:
      "La tarea se planifica, se implementa, se verifica y se documenta desde un mismo agente, con las convenciones de cada proyecto.",
    flow: ["Tarea", "Código", "Pruebas", "Pull request"],
    shots: [
      {
        src: "odesk-agent/img-1.png",
        alt: "Odesk Agent con la terminal, el editor y el asistente en una ventana",
      },
      { src: "odesk-agent/img-2.png", alt: "Tablero de tareas de Odesk Agent" },
      { src: "odesk-agent/img-3.png", alt: "Biblioteca de subagentes y skills" },
      { src: "odesk-agent/img-4.png", alt: "Servicios del proyecto en marcha" },
    ],
    stack: ["MCP", "Agentes IA", "TypeScript", "Node.js", "GitHub", "Git", "Subagentes", "Skills", "Claude Code"],
    tint: "109 113 242",
    copilots: ["Claude Code", "OpenCode", "Codex"],
    featured: true,
  },
  {
    slug: "ecommerce-tecnologia",
    name: "Tienda de tecnología",
    label: "Comercio electrónico",
    title: "Tienda en línea de computadores, celulares y accesorios",
    summary:
      "Catálogo con variantes, carrito, cupones y pago en línea, y un panel para manejar inventario, ofertas y pedidos.",
    problem:
      "Negocios de tecnología sin una presencia digital sólida y con dificultad para ordenar productos, especificaciones, inventario y pedidos.",
    features: [
      "Fichas con variantes de color y capacidad, y especificaciones técnicas.",
      "Carrito, pago en línea, descuentos y cupones.",
      "Asistente de ventas con IA dentro de la tienda.",
      "Panel para productos, stock, categorías, ofertas, pedidos y clientes.",
    ],
    result:
      "La compra queda automatizada, y el inventario, los pedidos y los productos se controlan desde un solo panel.",
    flow: ["Catálogo", "Carrito", "Pago", "Pedido"],
    shots: [
      { src: "ecommerce-tech/img-1.png", alt: "Portada de la tienda de tecnología" },
      {
        src: "ecommerce-tech/img-2.png",
        alt: "Ficha de producto con color, capacidad y cupón de descuento",
      },
      { src: "ecommerce-tech/img-3.png", alt: "Productos en tendencia" },
      { src: "ecommerce-tech/img-5.png", alt: "Asistente de ventas con IA dentro de la tienda" },
    ],
    stack: ["Astro", "PostgreSQL", "Prisma", "Stripe", "TypeScript", "Node.js", "Tailwind CSS"],
    github: "https://github.com/millerbermeo/ecommerce-tienda",
    tint: "104 58 180",
    copilots: ["OpenCode", "Claude Code"],
    featured: true,
  },
  {
    slug: "chatbot-whatsapp-ia",
    name: "Chatbot de WhatsApp con IA",
    label: "Atención al cliente",
    title: "Chatbot de WhatsApp que responde, califica y pasa a un asesor",
    summary:
      "Atiende consultas a cualquier hora, califica al posible cliente y pasa la conversación a una persona cuando hace falta.",
    problem:
      "Empresas que perdían clientes potenciales por no poder atender consultas fuera del horario laboral.",
    features: [
      "Integrado con WhatsApp Business API y los modelos de OpenAI.",
      "Responde preguntas frecuentes y califica leads.",
      "Pasa la conversación a una persona cuando es necesario.",
    ],
    result:
      "Atención automática las 24 horas, con más del 70 % de las consultas frecuentes resueltas sin intervención humana.",
    flow: ["Mensaje", "IA", "Lead", "Asesor"],
    shots: [{ src: "chat.png", alt: "Bandeja de conversaciones de WhatsApp" }],
    stack: ["Node.js", "WhatsApp API", "OpenAI API", "PostgreSQL"],
    github: "https://github.com/millerbermeo/chatbot-whatsapp",
    deploy: "https://chat-whatsapp-sigma.vercel.app/",
    tint: "74 138 205",
    copilots: ["OpenCode", "Codex"],
  },
  {
    slug: "enviosw",
    name: "Enviosw",
    label: "Marketplace local",
    title: "Enviosw: los comercios de Pitalito, Huila, en un solo catálogo",
    summary:
      "Restaurantes, tiendas, farmacias y licoreras en un marketplace de domicilios; el pedido llega al negocio por WhatsApp.",
    problem:
      "Comercios locales sin un canal digital común para vender y coordinar domicilios: el cliente debía contactar a cada negocio por separado.",
    features: [
      "Catálogo por categorías: restaurantes, compras, farmacia, licores, mensajería y más.",
      "Ficha de cada comercio con su menú y carrito de compras.",
      "Acceso con correo o con Google.",
      "El pedido se envía directamente al WhatsApp del negocio.",
    ],
    result:
      "Un canal de pedidos común para los comercios de Pitalito, del catálogo a WhatsApp sin fricción para el cliente.",
    flow: ["Categoría", "Comercio", "Carrito", "WhatsApp"],
    shots: [
      { src: "enviosw/img-1.png", alt: "Portada de Enviosw" },
      { src: "enviosw/img-2.png", alt: "Menú de un comercio" },
      { src: "enviosw/img-3.png", alt: "Carrito de compras" },
    ],
    stack: ["React", "TypeScript", "Node.js", "WhatsApp API", "Google OAuth"],
    github: "https://github.com/enviosw/front_enviosw",
    deploy: "https://enviosw.com",
    tint: "221 110 35",
    copilots: ["Claude Code", "OpenCode"],
  },
  {
    slug: "cobranza-creditos",
    name: "Cobranza y créditos",
    label: "SaaS de cartera",
    title: "Cobranza y gestión de créditos para prestamistas",
    summary:
      "Solicitudes, contratos, abonos y mora en un solo sistema, con el saldo y la fecha de corte de cada cliente a la vista.",
    problem:
      "Prestamistas y empresas de crédito que llevaban solicitudes, contratos, abonos y mora a mano, sin ver el saldo de cada cliente ni controlar las fechas de corte.",
    features: [
      "Aprobación guiada paso a paso: documentos, tasa y plazo.",
      "Contratos, abonos a interés o a capital, y retiros.",
      "Tablero con las próximas fechas de corte y los clientes en mora.",
      "Reportes de cartera, mora, intereses y abonos.",
      "Usuarios con acceso por módulos, y modo claro y oscuro.",
    ],
    result:
      "Cada crédito con su saldo, sus intereses y su fecha de corte, y trazabilidad desde la solicitud hasta el último abono.",
    flow: ["Solicitud", "Aprobación", "Contrato", "Abonos"],
    // La única captura disponible era la pantalla de acceso: la portada es el recorrido.
    shots: [],
    stack: ["React", "TypeScript", "TanStack Query", "Zustand", "Zod", "HeroUI", "Tailwind CSS", "Vite"],
    tint: "105 100 239",
    copilots: ["Claude Code", "OpenCode"],
  },
  {
    slug: "landing-contador",
    name: "Landing de servicios contables",
    label: "Sitio web",
    title: "Sitio web para un contador independiente",
    summary:
      "Servicios, tarifas visibles y contacto directo por WhatsApp para un contador público en Colombia.",
    problem:
      "Personas y empresas con dificultades para llevar sus obligaciones contables, tributarias y laborales, con riesgo de sanciones y desorden financiero.",
    features: [
      "Presentación de los servicios: asesoría tributaria, contabilidad, revisoría fiscal, gestión laboral, planeación financiera y constitución de empresas.",
      "Tarifas visibles y respuestas a las dudas frecuentes.",
      "Perfil del contador y contacto directo por WhatsApp.",
      "Preparada para buscadores (SEO).",
    ],
    result:
      "Más confianza y captación de clientes locales, con servicios y precios claros y contacto rápido.",
    shots: [
      { src: "landing-contador/img-1.png", alt: "Portada del sitio del contador" },
      { src: "landing-contador/img-3.png", alt: "Servicios contables" },
      { src: "landing-contador/img-5.png", alt: "Tarifas visibles" },
      { src: "landing-contador/img-4.png", alt: "Perfil del contador" },
      { src: "landing-contador/img-6.png", alt: "Contenido de TikTok integrado en el sitio" },
    ],
    stack: ["Astro", "TypeScript", "Tailwind CSS", "WhatsApp API", "SEO", "JavaScript"],
    github: "https://github.com/millerbermeo/contador_landing",
    deploy: "https://brianpedraza.com/",
    tint: "88 140 50",
    copilots: ["OpenCode"],
  },
];

/** Los que se publican: portada, páginas de caso y sitemap salen de aquí. */
export const visibleProjects = projects.filter((p) => !p.hidden);

/** Con barra final, como la URL canónica y la del sitemap. */
export const projectPath = (project: Pick<Project, "slug">) => `/proyectos/${project.slug}/`;
