
import { Container, Row, Col, Image } from 'react-bootstrap'
import headerImg from '../../assets/img/header-img.png'
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import { useGetContext } from '../../contexts/getContext'
import { IoLocationSharp } from "react-icons/io5";
import TypingOverlay from './TypingOverlay';

const Header = () => {
  const { esp } = useGetContext()

  return (
    <section className='banner' id='header'>
      <Container className='pt-4'>
      <div className='headerBackground rounded-3 p-4'>
        <Row className=' flex justify-content-end align-items-center'>
          <Col xs={12} lg={8} xl={7}>
            <TrackVisibility>
            {({isVisible})=>
              <div className={isVisible ? "animate__animated animate__fadeIn":""}>
                <span className='tagline px-3'>{esp ? 'Bienvenid@ a mi portafolio': 'Welcome to my portfolio'}</span>
                <p className='px-3 nameText mb-0 mb-1'>{esp ? 'Soy':'I am'} Millaray Painemil Herrera</p>

                <Row className='devText ps-3 p-0 m-0'>
                  <Col xs={12} className='p-0 m-0 d-display wrap'>
                     <TypingOverlay esp={esp} />
                  </Col>
                </Row>

                <p className='headerSubtext px-3 my-1'>{esp
                  ? 'Construyo software con una fuerte mirada de calidad, combinando desarrollo y automatización de pruebas para entregar soluciones confiables, seguras y mantenibles. Aprendo rápido nuevos lenguajes y herramientas, me adapto con facilidad a los cambios y tengo una base sólida en ciberseguridad (ISC2 CC). Mi formación en nutrición clínica marca mi forma de trabajar: analítica, detallista, empática con las personas usuarias y cómoda comunicándome en equipos multidisciplinarios. Sigo estudiando de forma constante para mantenerme actualizada en la industria.'
                  : 'I build software with a strong quality mindset, combining development and test automation to deliver reliable, secure and maintainable solutions. I\'m quick to learn new languages and tools, adapt easily to change and have a solid grounding in cybersecurity (ISC2 CC). A background in clinical nutrition shapes how I work: analytical, detail-oriented, empathetic toward users and at ease communicating in multidisciplinary teams. I keep studying to stay up to date with the industry.'}</p>
                <div className='d-flex headerSubtext px-3 py-1'>
                  <IoLocationSharp size={23}/> <p> Santiago, Chile</p>
                </div>
                
              </div>
            }
            </TrackVisibility>
          </Col>
          <Col xs={12} lg={4} xl={5} className='d-flex justify-content-center align-items-center'>
            <TrackVisibility>
                {({ isVisible }) =>
                  <div className={isVisible ? "animate__animated animate__zoomIn" : ""}>
                    <Image src={headerImg} className='photoHeader' roundedCircle alt="Header Img"/>
                  </div>}
              </TrackVisibility>
          </Col>    
        </Row>
        </div>
      </Container>
    </section>
  )
}

export default Header
