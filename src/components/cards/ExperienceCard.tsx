import { Button, Card, Col, Container, Image, OverlayTrigger, Popover, Row } from 'react-bootstrap'
import type { Experience } from '../../types/data'
import { usePortfolio } from '../../contexts/portfolioContext'

/** Botón que muestra las funciones del cargo en un popover (tablet y celular) */
const TasksButton = ({ tasks, className }: { tasks: string[]; className: string }) => {
  const { esp } = usePortfolio()
  return (
    <OverlayTrigger
      trigger='click'
      placement='bottom'
      overlay={
        <Popover>
          {tasks.map((task) => <Popover.Body key={task}>{task}</Popover.Body>)}
        </Popover>
      }
    >
      <Button size='sm' className={className} variant='info'>{esp ? 'Funciones' : 'Functions'}</Button>
    </OverlayTrigger>
  )
}

const ExperienceCard = ({ img, role, place, date, color, tasks }: Experience) => {
  const info = (
    <>
      <p className='roleText my-0'>{role}</p>
      <p className='placeText my-0'>{place}</p>
      <p className='dateText my-0'>{date}</p>
    </>
  )

  return (
    <Container className='expCard my-3 py-2'>
      {/* Escritorio: la descripción aparece al pasar el mouse */}
      <Card className='d-none d-lg-block'>
        <div className='logoContent rounded-3' style={{ backgroundColor: color }}>
          <Row>
            <Col xs={4} md={3} className='ps-1'>
              <Image src={img} alt={place} />
            </Col>
            <Col xs={8} xl={9} className='d-flex flex-column py-3 px-2'>{info}</Col>
          </Row>
        </div>
        <Col className='content rounded-3'>
          {tasks.map((task) => <p className='px-3 my-1' key={task}>- {task}</p>)}
        </Col>
      </Card>

      {/* Tablet y celular: botón "Funciones" a la derecha (sm) o abajo (xs y md) */}
      <Row className='d-lg-none rounded-3 mdRow' style={{ backgroundColor: color }}>
        <Col xs={4} sm={3} md={4} className='mx-0 my-1 p-0'>
          <Image src={img} alt={place} className='m-0 p-0' />
        </Col>
        <Col xs={8} sm={6} md={8} className='d-flex flex-column align-self-center py-2'>{info}</Col>
        {/* El margen va en la columna: el botón ocupa el 100% y un margen propio lo sacaba de la tarjeta */}
        <Col sm={3} className='m-0 p-0 pe-1 d-none d-sm-block d-md-none align-self-center'>
          <TasksButton tasks={tasks} className='py-1' />
        </Col>
        {/* Abajo, el botón es el borde inferior de la tarjeta: sin márgenes y recortado por sus esquinas */}
        <Col xs={12} className='m-0 p-0 d-sm-none d-md-block d-grid'>
          <TasksButton tasks={tasks} className='py-1 rounded-0' />
        </Col>
      </Row>
    </Container>
  )
}

export default ExperienceCard
