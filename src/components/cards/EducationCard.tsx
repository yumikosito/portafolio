import { ButtonGroup, Col, Container, Dropdown, DropdownButton, Image, Row } from 'react-bootstrap'
import type { Education } from '../../types/data'

const EducationCard = ({ img, degree, place, date, color, certificates }: Education) => (
  <Container className='eduCard my-3' style={{ backgroundColor: color }}>
    <div className='eduContent p-2'>
      <Row>
        <Col xs={3} className='d-flex justify-content-center'>
          <Image className='eduImg' src={img} alt={place} />
        </Col>
        <Col xs={9}>
          <Row>
            <p className='eduTitle my-1'>{degree}</p>
            <Col xs={certificates ? 7 : 12}>
              <p className='eduPlaceTime mb-1'>{place}<br />{date}</p>
            </Col>
            {certificates && (
              <Col className='p-0' xs={5}>
                <DropdownButton as={ButtonGroup} size='sm' variant='secondary' title={certificates.title}>
                  {certificates.items.map((item) => (
                    <Dropdown.Item key={item.url} href={item.url} target='_blank' rel='noopener noreferrer'>{item.name}</Dropdown.Item>
                  ))}
                </DropdownButton>
              </Col>
            )}
          </Row>
        </Col>
      </Row>
    </div>
  </Container>
)

export default EducationCard
