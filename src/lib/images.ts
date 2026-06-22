/**
 * Fotos originales BioPilates — clasificación:
 *
 * studio/     → instalaciones, galería y banners de "Nuestro Centro"
 * classes/    → clases en acción, evaluación, horarios
 * team/       → Daniela Montero de Caso
 */

const img = (path: string) => `/images/${path}`;

export const IMAGES = {
  /** Home — clase reformer con luz natural */
  hero: img("classes/clase-reformer-duo.jpg"),

  /** Home — supervisión kinesiológica en sesión */
  objectives: img("classes/supervision-tecnica.jpg"),

  /** Clases — evaluación / atención personalizada */
  evaluation: img("classes/atencion-personalizada.jpg"),

  /** Clases — Pilates Reformer grupal */
  reformer: img("classes/clase-estiramiento.jpg"),

  /** Profesional — retrato Daniela */
  professional: img("team/daniela-retrato.jpg"),

  /** Profesional — Daniela en clase */
  professionalAction: img("team/daniela-clase.jpg"),

  /** Horarios — clase grupal */
  schedule: img("classes/clase-grupal-pesas.jpg"),

  pageHero: {
    centro: img("studio/estudio-principal.jpg"),
    clases: img("classes/clase-grupal.jpg"),
    horarios: img("classes/clase-grupal-pesas.jpg"),
    contacto: img("studio/estudio-ventana.jpg"),
  },

  gallery: [
    {
      src: img("studio/estudio-panoramica.jpg"),
      alt: "Vista panorámica del estudio BioPilates con reformers de madera",
      span: "col-span-2 row-span-2",
    },
    {
      src: img("studio/estudio-reformers.jpg"),
      alt: "Reformers y equipamiento del estudio",
      span: "col-span-1",
    },
    {
      src: img("studio/estudio-ventana.jpg"),
      alt: "Estudio con luz natural y estanterías de accesorios",
      span: "col-span-1",
    },
    {
      src: img("classes/clase-reformer-duo.jpg"),
      alt: "Clase de Pilates Reformer en BioPilates",
      span: "col-span-2",
    },
  ],

  /** Extra — especialización embarazo (disponible para futuras secciones) */
  prenatal: img("classes/pilates-embarazo.jpg"),
} as const;
