import { Col, Container, Row } from 'react-bootstrap'
import { RxDot } from 'react-icons/rx'
import { usePortfolio } from '../../contexts/portfolioContext'
import type { Lang } from '../../types/data'

const softSkills: Record<Lang, string[]> = {
  esp: ['Trabajo en equipo', 'Empatía', 'Resolución de problemas', 'Comunicación efectiva', 'Adaptabilidad al cambio', 'Proactividad', 'Trabajo bajo presión'],
  eng: ['Teamwork', 'Empathy', 'Problem solving', 'Effective communication', 'Adaptability', 'Proactivity', 'Working under pressure'],
}

const SoftSkills = () => {
  const { esp, lang } = usePortfolio()

  return (
    <Container className='my-2 py-3 mx-0' id='softCard'>
      <h2>- {esp ? 'Blandas' : 'Soft'}</h2>
      <Row className='d-flex justify-content-between align-items-center my-2 py-2 ps-4'>
        {softSkills[lang].map((skill) => (
          <Col xs={12} md={6} xl={4} key={skill}>
            <p><RxDot size={15} /> {skill}</p>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default SoftSkills
