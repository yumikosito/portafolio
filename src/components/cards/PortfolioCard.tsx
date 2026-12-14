import type { Project } from '../../types/data'
import { Button, Col, Container, Image, ListGroup, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import { IoCalendarOutline } from "react-icons/io5";
import { FiExternalLink } from "react-icons/fi";
import { FaCode } from "react-icons/fa6";
import { useGetContext } from '../../contexts/getContext'

const PortfolioCard = (project: Project) => {
  const { esp } = useGetContext()
  return (
    <div className='w-100'>
      <Container id='portCard' className='h-100'>
        <div className='postcard h-100'>
          <Row className='g-0 h-100'>
            <Col xs={12} md className='px-2'>
              <Row className='d-flex flex-column px-3 pt-3 pb-1'>
                <h3 className='portTitle px-3'>{project.title}</h3>
                <div className='d-flex px-3'>
                  <IoCalendarOutline size={20}/><h6 className='portDate align-items-center mx-2'>{project.date}</h6>
                </div>
                
                <div className='bar my-2 mx-1 rounded-3 px-'></div>

                <ListGroup horizontal className='px-1'>
                  <ListGroup.Item className='portListAuthor'><FaCode size={11}/> {project.author}</ListGroup.Item> 
                  <ListGroup.Item className='portListLink'>
                    
                    <FiExternalLink size={11}/>
                    {project.website.status ?
                    <a href={project.website.url} target="_blank"> {esp ? 'Visitar página': 'Website'} </a>
                    :
                    <a className=''> {project.website.soon ? (esp ? 'Próximamente' : 'Coming soon') : (esp ? 'Privado': 'Private')}</a>
                    }
                    </ListGroup.Item>
                </ListGroup>

                <p className='portText my-2 px-2 py-1'>{project.category.resume}</p>
                 </Row>
                <Row className='mb-2 pb-2 d-flex mx-1 justify-content-evenly'>
                    {project.category.details.map((detail,index)=>(
                      <Col xs={4} className='' key={index}>
                        <OverlayTrigger
                          key={index}
                          placement='bottom'
                          overlay={  
                          <Tooltip id={`tooltip-${detail}`}>                       
                            {detail.items.map((item,index)=>(
                              <ListGroup.Item className='portListDetail' key={index}>- {item}</ListGroup.Item>
                            ))}
                          </Tooltip>
                          }
                          >
                          <Button className='px-2 mx-1' variant="info">{detail.name}</Button>
                        </OverlayTrigger>
                       </Col>
                    ))}
                </Row>
            </Col >

            <Col xs={12} md='auto' className='portImgCol'>
             <Image className='portImg' src={project.imgMb} alt={project.title}/>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  )
}

export default PortfolioCard
