import PortfolioCard from '../components/cards/PortfolioCard'
import { Col, Container, Row } from 'react-bootstrap'
import { useGetContext } from '../contexts/getContext'

const Portfolio = () => {
  const { ports, esp } = useGetContext()
  return (
    <div>
      <Container className='mt-2 py-2' id='portfolio'>
        <h1 className='mt-5'>{esp ? 'Proyectos': 'Projects'}</h1>
        <Row>
        { ports.map((port,index) =>(
          <Col xs={12} xl={6} className='my-4 d-flex' key={index}>
            <PortfolioCard {...port}/>
          </Col>
        ))}
        </Row>
      </Container>
    </div>
  )
}

export default Portfolio
