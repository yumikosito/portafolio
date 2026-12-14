import { Container } from 'react-bootstrap'
import TechSkills from '../components/skills/TechSkills'
import SoftSkills from '../components/skills/SoftSkills'
import LangSkills from '../components/skills/LangSkills'
import { usePortfolio } from '../contexts/portfolioContext'

const Skills = () => {
  const { esp } = usePortfolio()

  return (
    <Container id='skills' className='my-2 py-3'>
      <h1 className='mt-5'>{esp ? 'Habilidades' : 'Skills'}</h1>
      <TechSkills />
      <hr className='skillHr' />
      <SoftSkills />
      <hr className='skillHr' />
      <LangSkills />
    </Container>
  )
}

export default Skills
