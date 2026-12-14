import { Col, Container, Row } from 'react-bootstrap'
import PortfolioCard from '../components/cards/PortfolioCard'
import { usePortfolio } from '../contexts/portfolioContext'

const Portfolio = () => {
  const { projects, esp } = usePortfolio()

  return (
    <Container id='portfolio' className='mt-2 py-2'>
      <h1 className='mt-5'>{esp ? 'Proyectos' : 'Projects'}</h1>
      <Row>
        {projects.map((project) => (
          <Col xs={12} xl={6} className='my-4 d-flex' key={project.title}>
            <PortfolioCard {...project} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Portfolio
