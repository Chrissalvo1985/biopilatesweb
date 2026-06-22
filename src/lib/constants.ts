export const SITE = {
  name: "BioPilates",
  tagline: "Kinesiología y Pilates",
  phone: "+56 9 79617604",
  phoneHref: "56979617604",
  email: "biopilateschile@gmail.com",
  address: "Aguas Claras 1593, local 20, La Reina, Santiago",
  whatsappMessage:
    "Hola BioPilates, me gustaría obtener más información sobre las clases.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/nuestro-centro", label: "Nuestro Centro" },
  { href: "/clases-y-evaluacion", label: "Clases y Evaluación" },
  { href: "/horarios-y-valores", label: "Horarios y Valores" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const PILLARS = [
  {
    title: "Supervisión kinesiológica",
    description:
      "Cada clase es dirigida por un kinesiólogo con experiencia en rehabilitación, garantizando técnica segura y adaptaciones personalizadas.",
    icon: "stethoscope" as const,
  },
  {
    title: "Grupos reducidos",
    description:
      "Máximo 4–5 personas por sesión. Atención cercana, corrección constante y progresión adaptada a tu cuerpo.",
    icon: "users" as const,
  },
  {
    title: "Ambiente sereno",
    description:
      "Un espacio cálido con madera, luz natural y vista al jardín. Diseñado para desconectar y concentrarte en tu bienestar.",
    icon: "leaf" as const,
  },
] as const;

export const PRICING = {
  group: [
    { label: "Menos de 8 clases al mes", price: "$14.950" },
    { label: "8 o más clases al mes", price: "$13.455", highlight: true },
    { label: "12 o más clases al mes", price: "$12.110" },
  ],
  personal: { label: "Clase personalizada y evaluación", price: "$25.300" },
} as const;

export const SCHEDULE = {
  mornings: ["08:00", "09:00", "10:00", "11:00"],
  afternoons: ["16:00", "17:00", "18:00", "19:00", "20:00"],
} as const;

export const CREDENTIALS = [
  "Diplomado Experto Universitario en Pilates Terapéutico, Universidad de Barcelona",
  "Instructora Certificada STOTT PILATES, Pilates Motiva",
  "Certificación Thai Traditional Massage, Wat Po y Chetawan Schools, Tailandia",
  "4 Workshops Nature Pilates Education (Ricardo Jaramillo): fuerza en reformer, Pilates para hombres, embarazo y niveles avanzados MAT",
] as const;
