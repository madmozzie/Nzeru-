import { cookies } from "next/headers";

export type Locale = "pt" | "en";

export const LOCALE_COOKIE = "nzeru-lang";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const locale = cookieStore.get(LOCALE_COOKIE)?.value;

  return locale === "en" ? "en" : "pt";
}

export const shellCopy = {
  pt: {
    platformLabel: "Plataforma académica de IA",
    footerTagline:
      "Aprender, usar, verificar e governar IA com responsabilidade.",
    footerDescription:
      "Uma plataforma aberta para estudantes, docentes, pesquisadores e instituições que querem usar IA com mais clareza e integridade.",
    footerStart: "Começar",
    footerPractice: "Prática",
    footerIntegrity: "Integridade",
    institutionalLabel: "Institucional",
    guidesToolsLabel: "Guias e Ferramentas",
    toolsLibraryLabel: "Catálogo de Ferramentas",
    libraryLabel: "Biblioteca",
    aboutLabel: "Sobre",
    nav: [
      { href: "/", label: "Início" },
      { href: "/practice-lab", label: "Laboratório" },
      { href: "/integridade", label: "Integridade" },
      { href: "/toolkits", label: "Guias e Ferramentas" },
      { href: "/biblioteca", label: "Biblioteca" },
      { href: "/sobre", label: "Sobre" },
    ],
    langLabel: "Idioma",
    menu: "Menu",
  },
  en: {
    platformLabel: "Academic AI platform",
    footerTagline:
      "Learn, use, verify, and govern AI responsibly.",
    footerDescription:
      "An open platform for students, teachers, researchers, and institutions that want to use AI with more clarity and integrity.",
    footerStart: "Start",
    footerPractice: "Practice",
    footerIntegrity: "Integrity",
    institutionalLabel: "Institutional",
    guidesToolsLabel: "Guides & Tools",
    toolsLibraryLabel: "Tools Catalog",
    libraryLabel: "Library",
    aboutLabel: "About",
    nav: [
      { href: "/", label: "Home" },
      { href: "/practice-lab", label: "Practice Lab" },
      { href: "/integridade", label: "Integrity" },
      { href: "/toolkits", label: "Guides & Tools" },
      { href: "/biblioteca", label: "Library" },
      { href: "/sobre", label: "About" },
    ],
    langLabel: "Language",
    menu: "Menu",
  },
} as const;
