import { Button, Col, Container, Image, ListGroup, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import { IoCalendarOutline } from 'react-icons/io5'
import { FiExternalLink } from 'react-icons/fi'
import { FaCode } from 'react-icons/fa6'
import type { Project } from '../../types/data'
import { usePortfolio } from '../../contexts/portfolioContext'

const PortfolioCard = ({ image, title, date, author, summary, details, url, soon }: Project) => {
  const { esp } = usePortfolio()
  const noLinkText = soon ? (esp ? 'Próximamente' : 'Coming soon') : (esp ? 'Privado' : 'Private')

  return (
    <div className='w-100'>
      <Container className='portCard h-100'>
        <div className='postcard h-100'>
          <Row className='g-0 h-100'>
            <Col xs={12} md className='px-2'>
              <Row className='d-flex flex-column px-3 pt-3 pb-1'>
                <h3 className='portTitle px-3'>{title}</h3>
                <div className='d-flex px-3'>
                  <IoCalendarOutline size={20} /><h6 className='portDate align-items-center mx-2'>{date}</h6>
                </div>

                <div className='bar my-2 mx-1 rounded-3'></div>

                <ListGroup horizontal className='px-1'>
                  <ListGroup.Item className='portListAuthor'><FaCode size={11} /> {author}</ListGroup.Item>
                  <ListGroup.Item className='portListLink'>
                    <FiExternalLink size={11} />
                    {url
                      ? <a href={url} target='_blank' rel='noopener noreferrer'> {esp ? 'Visitar página' : 'Website'} </a>
                      : <span className='portNoLink'> {noLinkText}</span>}
                  </ListGroup.Item>
                </ListGroup>

                <p className='portText my-2 px-2 py-1'>{summary}</p>
              </Row>
              <Row className='mb-2 pb-2 d-flex mx-1 justify-content-evenly'>
                {details.map((detail) => (
                  <Col xs={4} key={detail.name}>
                    <OverlayTrigger
                      placement='bottom'
                      overlay={
                        <Tooltip id={`tooltip-${title}-${detail.name}`}>
                          {detail.items.map((item) => (
                            <ListGroup.Item className='portListDetail' key={item}>- {item}</ListGroup.Item>
                          ))}
                        </Tooltip>
                      }
                    >
                      <Button className='px-2 mx-1' variant='info'>{detail.name}</Button>
                    </OverlayTrigger>
                  </Col>
                ))}
              </Row>
            </Col>

            <Col xs={12} md='auto' className='portImgCol'>
              <Image className='portImg' src={image} alt={title} />
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  )
}

export default PortfolioCard
