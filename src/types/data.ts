export interface Localized<T> {
  esp: T[]
  eng: T[]
}

export interface Certification {
  img: string
  /** 0 = curso/certificado, 1 = diplomado */
  type: 0 | 1
  title: string
  primary_company: string
  companys: { active: true; names: string[] } | { active: false }
  date: string
  color: string
  url: string
}

export interface EducationCertItem {
  name: string
  url: string
}

export interface Education {
  img: string
  degree: string
  place: string
  date: string
  color: string
  certs: { active: true; title: string; items: EducationCertItem[] } | { active: false }
}

export interface Experience {
  img: string
  role: string
  place: string
  time: string
  color: string
  tasks: string[]
}

export interface ProjectDetail {
  name: string
  items: string[]
}

export interface Project {
  imgMb: string
  title: string
  date: string
  author: string
  category: {
    resume: string
    details: ProjectDetail[]
  }
  /** Sin sitio: soon = todavía no publicado ("Próximamente"); si no, es privado */
  website: { status: true; url: string } | { status: false; soon?: boolean }
}
