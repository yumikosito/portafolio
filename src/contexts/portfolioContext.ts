import { createContext, useContext, type Dispatch, type SetStateAction } from 'react'
import type { Certification, Education, Experience, Lang, Project } from '../types/data'

export interface PortfolioContextValue {
  lang: Lang
  /** Atajo para los textos de la interfaz: esp ? 'texto' : 'text' */
  esp: boolean
  setLang: Dispatch<SetStateAction<Lang>>
  experience: Experience[]
  projects: Project[]
  education: Education[]
  certifications: Certification[]
}

export const PortfolioContext = createContext<PortfolioContextValue | undefined>(undefined)

export const usePortfolio = (): PortfolioContextValue => {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio debe usarse dentro de <PortfolioProvider>')
  }
  return context
}
