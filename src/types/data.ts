export type Lang = 'esp' | 'eng'

/** Una lista de elementos por idioma */
export type Localized<T> = Record<Lang, T[]>

export interface Certification {
  img: string
  kind: 'course' | 'diploma'
  title: string
  /** Institución que emite el certificado */
  issuer: string
  /** Empresas asociadas, si las hay */
  partners?: string[]
  date: string
  color: string
  url: string
}

export interface Link {
  name: string
  url: string
}

export interface Education {
  img: string
  degree: string
  place: string
  date: string
  color: string
  certificates?: { title: string; items: Link[] }
}

export interface Experience {
  img: string
  role: string
  place: string
  date: string
  color: string
  tasks: string[]
}

export interface ProjectDetail {
  name: string
  items: string[]
}

export interface Project {
  image: string
  title: string
  date: string
  author: string
  summary: string
  details: ProjectDetail[]
  /** Sitio o repositorio público. Sin url: "Próximamente" si soon, si no "Privado" */
  url?: string
  soon?: boolean
}
