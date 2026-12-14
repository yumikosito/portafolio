import { Container, Row } from 'react-bootstrap'
import { useGetContext } from '../../contexts/getContext'

const Footer = () => {
  const { esp } = useGetContext()
  return (
    <div>
      <Container fluid id='footer' className='px-5 mt-4 py-3'>
        <Row>
          <p className='d-flex justify-content-center align-items-center footerText py-2'>{esp ? 'Página creada por':'Website created by'} Millaray Painemil · 2025 - {new Date().getFullYear()}</p>
        </Row>
      </Container>
      
    </div>
  )
}

export default Footer
