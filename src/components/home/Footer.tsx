import { Container, Row } from 'react-bootstrap'
import { useGetContext } from '../../contexts/getContext'

const Footer = () => {
  const { esp } = useGetContext()
  return (
    <div>
      <Container fluid id='footer' className='px-5 mt-4 py-3'>
        <Row>
          <p className='d-flex justify-content-center align-items-center footerText py-2'>{esp ? 'Página creada por':'Website created by'} Millaray Painemil {esp ? 'en':'in'} 2025.</p>
        </Row>
      </Container>
      
    </div>
  )
}

export default Footer
