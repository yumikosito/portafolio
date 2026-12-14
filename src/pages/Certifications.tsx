import { Accordion, Col, Container, Row } from 'react-bootstrap'
import CertificationCard from '../components/cards/CertificationCard'
import { usePortfolio } from '../contexts/portfolioContext'
import type { Certification } from '../types/data'

const groups: { kind: Certification['kind']; esp: string; eng: string }[] = [
  { kind: 'diploma', esp: 'Diplomados', eng: 'Diplomas' },
  { kind: 'course', esp: 'Cursos/Certificados', eng: 'Courses/Certifications' },
]

const Certifications = () => {
  const { certifications, esp, lang } = usePortfolio()

  return (
    <Container id='certifications' className='mt-2 py-2'>
      <h1 className='mb-4 mt-5'>{esp ? 'Certificaciones' : 'Certifications'}</h1>
      <Accordion>
        {groups.map((group) => (
          <Accordion.Item eventKey={group.kind} key={group.kind}>
            <Accordion.Header>{group[lang]}</Accordion.Header>
            <Accordion.Body>
              <Row>
                {certifications.filter((cert) => cert.kind === group.kind).map((cert) => (
                  <Col xs={12} lg={6} key={cert.title}>
                    <CertificationCard {...cert} />
                  </Col>
                ))}
              </Row>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  )
}

export default Certifications
