import { useEffect, useRef, useState } from 'react'
import { Container, Form, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { BsGithub, BsLinkedin } from 'react-icons/bs'
import { usePortfolio } from '../../contexts/portfolioContext'

const NavBar = () => {
  const { esp, setLang } = usePortfolio()
  const [scrolled, setScrolled] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  // Al bajar, la barra pasa de transparente a naranja
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // En celular, tocar fuera del menú abierto lo cierra
  useEffect(() => {
    if (!expanded) return
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setExpanded(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [expanded])

  return (
    <Navbar
      ref={navRef}
      fixed='top'
      expand='lg'
      expanded={expanded}
      onToggle={setExpanded}
      id='navbarConfig'
      className={scrolled ? 'scrolled' : ''}
    >
      <Container fluid>
        <Form>
          <Form.Check
            type='switch'
            id='langSwitch'
            label='ESP/ENG'
            checked={!esp}
            onChange={(event) => setLang(event.target.checked ? 'eng' : 'esp')}
          />
        </Form>
        <Navbar.Toggle aria-controls='responsive-navbar-nav' />
        <Navbar.Collapse id='responsive-navbar-nav' className='justify-content-end'>
          <Nav>
            <Nav.Link className='navbarText' href='#header'>Home</Nav.Link>
            <NavDropdown title={esp ? 'Sobre mí' : 'About me'} className='navbarText'>
              <NavDropdown.Item className='navbarText' href='#skills'>{esp ? 'Habilidades' : 'Skills'}</NavDropdown.Item>
              <NavDropdown.Item className='navbarText' href='#experience'>{esp ? 'Experiencia' : 'Experience'}</NavDropdown.Item>
              <NavDropdown.Item className='navbarText' href='#certifications'>{esp ? 'Certificaciones' : 'Certifications'}</NavDropdown.Item>
              <NavDropdown.Item className='navbarText' href='#education'>{esp ? 'Educación' : 'Education'}</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href='#portfolio' className='navbarText'>{esp ? 'Proyectos' : 'Projects'}</Nav.Link>
            <Nav.Link href='https://www.linkedin.com/in/millaray-painemil/' target='_blank' rel='noopener noreferrer' aria-label='LinkedIn'>
              <BsLinkedin size={25} className='bi bi-linkedin' />
            </Nav.Link>
            <Nav.Link href='https://github.com/yumikosito' target='_blank' rel='noopener noreferrer' aria-label='GitHub'>
              <BsGithub size={25} className='bi bi-github' />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavBar
