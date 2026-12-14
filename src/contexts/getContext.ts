import { createContext, useContext, type Dispatch, type SetStateAction } from 'react'
import type { Certification, Education, Experience, Project } from '../types/data'

export interface GetContextValue {
  exps: Experience[]
  ports: Project[]
  edus: Education[]
  certs: Certification[]
  esp: boolean
  setEsp: Dispatch<SetStateAction<boolean>>
}

export const GetContext = createContext<GetContextValue | undefined>(undefined)

export const useGetContext = (): GetContextValue => {
  const context = useContext(GetContext)
  if (!context) {
    throw new Error('useGetContext debe usarse dentro de <GetProvider>')
  }
  return context
}
