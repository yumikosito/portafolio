import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useState, useEffect, useRef } from 'react';
import { Linkedin, Github} from 'react-bootstrap-icons';
import { Form } from 'react-bootstrap';
import { useGetContext } from '../../contexts/getContext'


const NavBar = () => {
  const { esp, setEsp } = useGetContext()
  const [scrolled,setScrolled]=useState(false);
  const [expanded, setExpanded] = useState(false);

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        expanded && 
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setExpanded(false); 
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [expanded]);


  return (
    <div>
      <Navbar
        ref={navRef}
        fixed="top"
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
        id="navbarConfig"
        className={scrolled ? "scrolled" : ""}
      >
      <Container fluid>
        <Form onChange={() =>{
          const newToggle = !esp;
          setEsp(newToggle); 
        }}>
          <Form.Check
            type="switch"
            id="langSwitch"
            label="ESP/ENG"
          />
        </Form>
        <Navbar.Toggle aria-controls="responsive-navbar-nav"  />
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end" >
          <Nav>
            <Nav.Link className='navbarText' href='#header'>Home</Nav.Link>
            <NavDropdown title={esp ? "Sobre mí":"About me"} className='navbarText'>
              <NavDropdown.Item className='navbarText' href='#skills'>{esp ? 'Habilidades': 'Skills'}</NavDropdown.Item>
              <NavDropdown.Item className='navbarText' href='#experience'>{esp ? 'Experiencia':'Experience'}</NavDropdown.Item>
              <NavDropdown.Item className='navbarText' href='#certifications'>{esp ? 'Certificaciones': 'Certifications'}</NavDropdown.Item>
              <NavDropdown.Item className='navbarText' href='#education'>{esp ? 'Educación':'Education'}</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href='#portfolio' className='navbarText'>{esp ? 'Proyectos': 'Projects'}</Nav.Link>
            <Nav.Link href="https://www.linkedin.com/in/millaray-painemil/" target='_blank'><Linkedin size={25}/></Nav.Link>
            <Nav.Link href="https://github.com/yumikosito" target='_blank'><Github size={25}/></Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}


export default NavBar
