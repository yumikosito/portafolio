import { useState, useEffect, type ReactNode } from 'react'
import { ExperienceJs } from '../assets/js/experience'
import { ProjectsJs } from '../assets/js/projects'
import { EducationJs } from '../assets/js/education'
import { CertificationsJs } from '../assets/js/certifications'
import type { Certification, Education, Experience, Project } from '../types/data'
import { GetContext } from './getContext'

interface GetProviderProps {
  children: ReactNode
}

const GetProvider = ({ children }: GetProviderProps) => {
  const [exps, setExps] = useState<Experience[]>([])
  const [ports, setPorts] = useState<Project[]>([])
  const [edus, setEdus] = useState<Education[]>([])
  const [certs, setCerts] = useState<Certification[]>([])
  const [esp, setEsp] = useState(true)

  useEffect(() => {
    const lang = esp ? 'esp' : 'eng'

    const load = async () => {
      const [experience, projects, education, certifications] = await Promise.all([
        ExperienceJs(),
        ProjectsJs(),
        EducationJs(),
        CertificationsJs(),
      ])
      setExps(experience[lang])
      setPorts(projects[lang])
      setEdus(education[lang])
      setCerts(certifications[lang])
    }

    load()
  }, [esp])

  return (
    <GetContext.Provider value={{ exps, ports, edus, certs, esp, setEsp }}>
      {children}
    </GetContext.Provider>
  )
}

export default GetProvider
