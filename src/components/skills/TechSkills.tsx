import type { CSSProperties } from 'react'
import type { IconType } from 'react-icons'
import { Col, Container, Row } from 'react-bootstrap'
import { FaBootstrap, FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaNode, FaPython, FaAws, FaDocker } from 'react-icons/fa'
import {
  SiJest, SiExpress, SiAdobephotoshop, SiCypress, SiSelenium, SiPostman, SiAppium,
  SiCucumber, SiPytest, SiTypescript, SiScala, SiMui, SiMongodb, SiBruno, SiClaude,
} from 'react-icons/si'
import { BiLogoPostgresql } from 'react-icons/bi'
import { IoLogoFigma, IoLogoJavascript } from 'react-icons/io5'
import { TbBrandOffice, TbBrandDjango, TbTestPipe, TbSql, TbRepeat, TbApi, TbTerminal2 } from 'react-icons/tb'
import { RiTailwindCssFill } from 'react-icons/ri'
import { AiOutlineApi } from 'react-icons/ai'
import { DiScrum } from 'react-icons/di'
import { useGetContext } from '../../contexts/getContext'
import PlaywrightIcon from '../../assets/img/playwright.png'
import BeautifulSoupLogo from '../../assets/img/bs.webp'

interface Tech {
  name: string
  /** Color de la marca al pasar el mouse */
  color?: string
  icon?: IconType
  img?: string
  /** Ancho de la imagen en px (por defecto 70) */
  imgWidth?: number
}

interface TechCategory {
  esp: string
  eng: string
  items: Tech[]
}

const categories: TechCategory[] = [
  {
    esp: 'Lenguajes de programación',
    eng: 'Programming',
    items: [
      { name: 'JavaScript', icon: IoLogoJavascript, color: '#f1df39' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'Python', icon: FaPython, color: '#3061a0' },
      { name: 'Scala', icon: SiScala, color: '#dc322f' },
      { name: 'SQL', icon: TbSql, color: '#e38c00' },
      { name: 'HTML', icon: FaHtml5, color: '#df6b0c' },
      { name: 'CSS', icon: FaCss3Alt, color: '#2e6aec' },
    ],
  },
  {
    esp: 'Frameworks y bases de datos',
    eng: 'Frameworks and Databases',
    items: [
      { name: 'React', icon: FaReact, color: '#27bce9' },
      { name: 'MUI', icon: SiMui, color: '#007fff' },
      { name: 'Node.js', icon: FaNode, color: '#82ca47' },
      { name: 'Express', icon: SiExpress, color: '#afafaf' },
      { name: 'Django', icon: TbBrandDjango, color: '#167958' },
      { name: 'Beautiful Soup', img: BeautifulSoupLogo, imgWidth: 150 },
      { name: 'Tailwind', icon: RiTailwindCssFill, color: '#3bd5e0' },
      { name: 'Bootstrap', icon: FaBootstrap, color: '#701ddd' },
      { name: 'PostgreSQL', icon: BiLogoPostgresql, color: '#4770c7' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
    ],
  },
  {
    esp: 'Automatización de pruebas',
    eng: 'Test Automation',
    items: [
      { name: 'Playwright', img: PlaywrightIcon },
      { name: 'Cypress', icon: SiCypress, color: '#42f1cb' },
      { name: 'Selenium', icon: SiSelenium, color: '#28db40' },
      { name: 'Appium', icon: SiAppium, color: '#6946e9' },
      { name: 'Cucumber', icon: SiCucumber, color: '#27bb4c' },
      { name: 'Behave', icon: TbTestPipe, color: '#2e8b57' },
      { name: 'Pytest', icon: SiPytest, color: '#b8dd30' },
      { name: 'Jest', icon: SiJest, color: '#d84a31' },
      { name: 'SuperTest', icon: TbApi, color: '#68027c' },
    ],
  },
  {
    esp: 'Pruebas de API',
    eng: 'API Testing',
    items: [
      { name: 'Postman', icon: SiPostman, color: '#db7028' },
      { name: 'Bruno', icon: SiBruno, color: '#f4aa41' },
      { name: 'SuperTest', icon: TbApi, color: '#68027c' },
      { name: 'Pytest', icon: SiPytest, color: '#b8dd30' },
      { name: 'REST APIs', icon: AiOutlineApi, color: '#6ba539' },
    ],
  },
  {
    esp: 'Herramientas y metodologías',
    eng: 'Tools and Methods',
    items: [
      { name: 'Git', icon: FaGitAlt, color: '#ec5813' },
      { name: 'Figma', icon: IoLogoFigma, color: '#50db8a' },
      { name: 'Photoshop', icon: SiAdobephotoshop, color: '#311b92' },
      { name: 'Microsoft Office', icon: TbBrandOffice, color: '#e95d0b' },
      { name: 'Agile', icon: TbRepeat, color: '#1fa3a3' },
      { name: 'Scrum', icon: DiScrum, color: '#217379' },
    ],
  },
]

/* Estas dos categorías van lado a lado en la misma fila desde tablet */
const artificialIntelligence: TechCategory = {
  esp: 'Inteligencia artificial',
  eng: 'Artificial Intelligence',
  items: [
    { name: 'Claude', icon: SiClaude, color: '#d97757' },
    { name: 'Claude Code', icon: TbTerminal2, color: '#d97757' },
  ],
}

const currentlyStudying: TechCategory = {
  esp: 'Estudiando actualmente',
  eng: 'Currently Studying',
  items: [
    { name: 'AWS CCP', icon: FaAws, color: '#ff9900' },
    { name: 'Docker', icon: FaDocker, color: '#2496ed' },
  ],
}

/** half: la categoría ocupa media fila, así que cada ícono toma el ancho de su nombre (sin cortarlo) en vez de una columna fija */
const TechItem = ({ name, icon: Icon, img, imgWidth = 70, color, half = false }: Tech & { half?: boolean }) => (
  <Col
    xs={6} md={half ? 'auto' : 4} lg={half ? 'auto' : 3}
    className={`d-flex flex-column justify-content-center align-items-center pt-1${half ? ' px-md-4 text-nowrap' : ''}`}
  >
    {img
      ? <img src={img} className='techIcon' width={imgWidth} alt='' />
      : Icon && <Icon className='techIcon' size={60} style={{ '--hover-color': color } as CSSProperties} />}
    <p className='iconTextTech'>{name}</p>
  </Col>
)

const TechSkills = () => {
  const { esp } = useGetContext()
  const lang = esp ? 'esp' : 'eng'

  return (
    <div>
      <Container className='my-2 py-3' id='techSkills'>
        <h2>- {esp ? 'Stack Tecnológico' : 'Tech stack'}</h2>
        <Row className='my-2 py-2 ps-4 d-flex'>
          {categories.map((category, index) => (
            <div key={category.eng}>
              {index > 0 && <hr />}
              <h3>{category[lang]}</h3>
              <Row className='justify-content-center py-2'>
                {category.items.map((tech) => <TechItem key={tech.name} {...tech} />)}
              </Row>
            </div>
          ))}

          <hr />
          <Row className='px-0'>
            {[artificialIntelligence, currentlyStudying].map((category, index) => (
              <Col xs={12} md={6} key={category.eng} className={index > 0 ? 'sideDivider' : undefined}>
                {/* En celular van una bajo la otra: separador horizontal; desde tablet, uno vertical (CSS) */}
                {index > 0 && <hr className='d-md-none' />}
                <h3>{category[lang]}</h3>
                <Row className='justify-content-center py-2'>
                  {category.items.map((tech) => <TechItem key={tech.name} {...tech} half />)}
                </Row>
              </Col>
            ))}
          </Row>
        </Row>
      </Container>
    </div>
  )
}

export default TechSkills
