import { Col, Container, Row } from 'react-bootstrap'
import ExperienceCard from '../components/cards/ExperienceCard'
import { usePortfolio } from '../contexts/portfolioContext'

const Experience = () => {
  const { experience, esp } = usePortfolio()

  return (
    <Container id='experience' className='my-1 py-2'>
      <h1 className='mt-5'>{esp ? 'Experiencia' : 'Experience'}</h1>
      <Row className='my-1 py-1 expRow'>
        {experience.map((item) => (
          <Col xs={12} md={{ span: 8, offset: 2 }} lg={{ span: 6, offset: 0 }} className='expCol' key={item.place}>
            <ExperienceCard {...item} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Experience
