// Tipos mínimos para librerías que no publican sus propias definiciones.

declare module 'react-on-screen' {
  import type { ComponentType, CSSProperties, ReactNode } from 'react'

  interface TrackVisibilityProps {
    once?: boolean
    throttleInterval?: number
    offset?: number
    partialVisibility?: boolean
    style?: CSSProperties
    className?: string
    tag?: string
    children?: ReactNode | ((state: { isVisible: boolean }) => ReactNode)
  }

  const TrackVisibility: ComponentType<TrackVisibilityProps>
  export default TrackVisibility
}
