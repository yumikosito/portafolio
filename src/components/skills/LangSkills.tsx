import { Col, Container, ProgressBar, Row } from 'react-bootstrap'
import { usePortfolio } from '../../contexts/portfolioContext'

/** Nivel de 0 a 100; className define el color de la barra en el CSS */
const languages = [
  { esp: 'Español', eng: 'Spanish', level: 100, className: 'spanishProg' },
  { esp: 'Inglés', eng: 'English', level: 85, className: 'englishProg' },
  { esp: 'Japonés', eng: 'Japanese', level: 25, className: 'japaneseProg' },
]

const LangSkills = () => {
  const { esp, lang } = usePortfolio()

  return (
    <Container className='my-2 py-3 mx-0' id='langCard'>
      <h2>- {esp ? 'Idiomas' : 'Languages'}</h2>
      <Row className='d-flex justify-content-between align-items-center my-2 py-2 ps-4'>
        {languages.map((language) => (
          <Col xs={6} sm={3} className={`${language.className} my-2`} key={language.eng}>
            <p className='langText m-0 p-0'>{language[lang]}</p>
            <ProgressBar animated striped now={language.level} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default LangSkills
