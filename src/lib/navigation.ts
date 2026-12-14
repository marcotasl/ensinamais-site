// Sitemap baseado no site atual ensinamais.com.br
// URLs preservadas do XML real (sem redirects).

export interface SubCourse {
  label: string;
  href: string;
}

export interface CourseCategory {
  title: string;
  slug: string;
  href: string;
  color: string;
  /* Tokens visuais reaproveitados pelo mega menu (fundo pastel da frente +
     título na cor sólida) e pelos heros das páginas de categoria. Tailwind
     direto pra evitar arbitrary classes ad-hoc nos consumidores. */
  bgPale: string;
  textBrand: string;
  hoverBg: string;
  icon: string;
  courses: SubCourse[];
}

export interface NavDropdown {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const SCHOOL_LOCATOR_URL = "https://escolas.ensinamais.com.br/";

const WHATSAPP_NUMBER = "551732148699";
const WHATSAPP_MESSAGE = "Olá, tenho interesse nos cursos da Ensina Mais!";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/* App Portal dos Pais (com.moveedu.appensinapais), não o app dos alunos. */
export const APP_PAIS_APP_STORE_URL = "https://apps.apple.com/br/app/id6737055451";
export const APP_PAIS_GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.moveedu.appensinapais";
export const STUDENT_PORTAL_URL = "https://portaldoaluno.ensinamais.com.br/login/";
export const FRANCHISE_URL = "https://sejafranqueado.moveedu.com.br/ensina-mais/";

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    title: "Apoio Escolar",
    slug: "apoio-escolar",
    href: "/cursos/apoio-escolar.html",
    color: "#039BE5",
    bgPale: "bg-em-blue-pale",
    textBrand: "text-em-blue-dark",
    hoverBg: "hover:bg-em-blue-light/40",
    icon: "BookOpen",
    courses: [
      { label: "Matemática — 2h semanais", href: "/cursos/apoio-escolar/matematica-apoio-escolar-2-horas-presencial" },
      { label: "Matemática — 4h semanais", href: "/cursos/apoio-escolar/matematica-apoio-escolar-4-horas-presencial" },
      { label: "Português — 2h semanais", href: "/cursos/apoio-escolar/portugues-apoio-escolar-2-horas-semanais-presencial" },
      { label: "Português — 4h semanais", href: "/cursos/apoio-escolar/portugues-apoio-escolar-4-horas-semanais-presencial" },
    ],
  },
  {
    title: "Robótica",
    slug: "robotica-ensina",
    href: "/cursos/robotica-ensina.html",
    color: "#7CB342",
    bgPale: "bg-em-green-pale",
    textBrand: "text-em-green-dark",
    hoverBg: "hover:bg-em-green-light/40",
    icon: "Cpu",
    courses: [
      { label: "Robótica Educacional", href: "/cursos/robotica-ensina/robotica-educacional-presencial" },
      { label: "Robótica Little Kids", href: "/cursos/robotica-ensina/robotica-little-kids-presencial" },
      { label: "Robótica Infantil", href: "/cursos/robotica-ensina/robotica-infantil-presencial" },
    ],
  },
  {
    title: "Programação",
    slug: "programacao-ensina",
    href: "/cursos/programacao-ensina.html",
    color: "#FF9800",
    bgPale: "bg-em-orange-pale",
    textBrand: "text-em-orange-dark",
    hoverBg: "hover:bg-em-orange-light/40",
    icon: "Monitor",
    courses: [
      { label: "Trilha Code", href: "/cursos/programacao-ensina/trilha-code-presencial" },
      { label: "Games", href: "/cursos/programacao-ensina/games-presencial" },
      { label: "Apps", href: "/cursos/programacao-ensina/apps-presencial" },
      { label: "Youtuber", href: "/cursos/programacao-ensina/curso-youtuber" },
      { label: "Minecraft Educacional", href: "/cursos/programacao-ensina/curso-minecraft" },
    ],
  },
  {
    title: "Inglês",
    slug: "ingles-ensina",
    href: "/cursos/ingles-ensina.html",
    color: "#EF5350",
    bgPale: "bg-em-coral-pale",
    textBrand: "text-em-coral-dark",
    hoverBg: "hover:bg-em-coral-light/40",
    icon: "Globe",
    courses: [
      { label: "Inglês Presencial", href: "/cursos/ingles-ensina/ingles-presencial" },
    ],
  },
];

export const MAIN_NAV: NavDropdown[] = [
  {
    label: "Cursos",
    href: "/cursos.html",
  },
  {
    label: "Escolas",
    href: SCHOOL_LOCATOR_URL,
  },
  {
    label: "Sobre Nós",
    href: "/sobre-nos",
    children: [
      { label: "Conheça a Ensina Mais", href: "/conheca-a-ensinamais" },
      { label: "Nossa História", href: "/nossa-historia" },
      { label: "Metodologia", href: "/metodologia" },
      { label: "App dos Pais", href: "/app-dos-pais" },
      { label: "Super Aluno", href: "/super-aluno" },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Fale Conosco",
    href: "/fale-conosco",
  },
];

export const PORTAL_LINKS = [
  { label: "Portal do Aluno", href: STUDENT_PORTAL_URL },
];
