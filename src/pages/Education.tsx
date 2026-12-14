import { Col, Container, Row } from 'react-bootstrap'
import EducationCard from '../components/cards/EducationCard'
import { usePortfolio } from '../contexts/portfolioContext'

const Education = () => {
  const { education, esp } = usePortfolio()

  return (
    <Container id='education' className='mt-2 py-2'>
      <h1 className='mt-5'>{esp ? 'Educación' : 'Education'}</h1>
      <Row>
        {education.map((item) => (
          <Col xs={12} md={6} key={item.degree}>
            <EducationCard {...item} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Education
