import { Button, Col, Container, Image, Row } from 'react-bootstrap'
import { FcDiploma1 } from 'react-icons/fc'
import type { Certification } from '../../types/data'
import { usePortfolio } from '../../contexts/portfolioContext'

const CertificationCard = ({ img, title, issuer, partners, date, color, url }: Certification) => {
  const { esp } = usePortfolio()

  return (
    <Container className='certCard my-3'>
      <div className='certContent px-3 py-2' style={{ backgroundColor: color }}>
        <Row>
          <Col xs={12} md={3} lg={12} xl={3} className='d-flex justify-content-center align-items-center'>
            <Image className='certImg' src={img} alt={issuer} />
          </Col>
          <Col xs={12} md={9} lg={12} xl={9} className='ps-3 d-flex flex-column justify-content-center'>
            <p className='m-0 p-0 certTitle'>{title}</p>
            <p className='m-0 p-0 certPCompany'>{issuer}</p>
            <p className='m-0 p-0 certDate'>{date}</p>

            <Row className='d-flex justify-content-between my-1'>
              <Col xs={12} xl={8}>
                <div className='d-flex flex-row justify-content-start'>
                  {partners?.map((partner) => (
                    <p key={partner} className='my-1 mx-2 py-1 px-2 certCompany'>{partner}</p>
                  ))}
                </div>
              </Col>
              <Col xs={12} xl={4} className='align-self-end'>
                <Button
                  variant='info'
                  className='d-flex align-items-center p-1'
                  href={url}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <FcDiploma1 size={22} className='me-1' />
                  {esp ? 'Certificado' : 'Certificate'}
                </Button>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </Container>
  )
}

export default CertificationCard
