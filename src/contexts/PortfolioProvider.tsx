import { useMemo, useState, type ReactNode } from 'react'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { education } from '../data/education'
import { certifications } from '../data/certifications'
import type { Lang } from '../types/data'
import { PortfolioContext } from './portfolioContext'

const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>('esp')

  const value = useMemo(() => ({
    lang,
    esp: lang === 'esp',
    setLang,
    experience: experience[lang],
    projects: projects[lang],
    education: education[lang],
    certifications: certifications[lang],
  }), [lang])

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export default PortfolioProvider
