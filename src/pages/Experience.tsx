import { Col, Container, Row } from 'react-bootstrap'
import ExperienceCard from '../components/cards/ExperienceCard'
import { useGetContext } from '../contexts/getContext'

const Experience = () => {
  const { exps, esp } = useGetContext()
  
  return (
    <div id='experience'>
      <Container className='my-1 py-2'>
        <h1 className='mt-5'>{esp ? 'Experiencia':'Experience'}</h1>
        <Row className='my-1 py-1 d-flex expRow'>
          {exps.map((item, index) =>(
            <Col xs={12} md={{ span: 8, offset: 2 }} lg={{ span: 6, offset: 0 }} className='expCol' key={index}>
              <ExperienceCard  {...item}/>
            </Col>
          ))
          }
        </Row>
      </Container>
    </div>
  )
}

export default Experience
