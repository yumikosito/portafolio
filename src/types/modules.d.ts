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

declare module 'react-router-hash-link' {
  import type { ForwardRefExoticComponent, RefAttributes } from 'react'
  import type { LinkProps, NavLinkProps } from 'react-router-dom'

  interface HashLinkExtraProps {
    smooth?: boolean
    scroll?: (element: HTMLElement) => void
    timeout?: number
    elementId?: string
  }

  export const HashLink: ForwardRefExoticComponent<LinkProps & HashLinkExtraProps & RefAttributes<HTMLAnchorElement>>
  export const NavHashLink: ForwardRefExoticComponent<NavLinkProps & HashLinkExtraProps & RefAttributes<HTMLAnchorElement>>
}
