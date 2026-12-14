import { useEffect, useState } from 'react'

const roles = {
  esp: ['Desarrolladora _FullStack', 'QA _Tester', 'QA _Automation', 'Desarrolladora _Frontend', 'Desarrolladora _Backend'],
  eng: ['FullStack _Developer', 'QA _Tester', 'QA _Automation', 'Frontend _Developer', 'Backend _Developer'],
}

const TYPING_DELAY = 200
/** Pausa con el texto completo antes de empezar a borrar */
const PAUSE = 2000

/** Escribe y borra los cargos uno tras otro, como una máquina de escribir */
const TypingOverlay = ({ esp }: { esp: boolean }) => {
  const words = esp ? roles.esp : roles.eng
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [delay, setDelay] = useState(TYPING_DELAY - Math.random() * 100)

  useEffect(() => {
    const timer = setTimeout(() => {
      const fullText = words[loopNum % words.length]

      if (!isDeleting) {
        const next = fullText.slice(0, text.length + 1)
        setText(next)
        if (next === fullText) {
          setIsDeleting(true)
          setDelay(PAUSE)
        }
        return
      }

      const next = text.slice(0, -1)
      setText(next)
      // Borra cada vez más rápido
      setDelay((prev) => prev / 2)
      if (next === '') {
        setIsDeleting(false)
        setLoopNum((n) => n + 1)
        setDelay(TYPING_DELAY)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, isDeleting, loopNum, delay, words])

  return (
    <span className='typing-text'>
      {text || '_'}
      <span className='cursor'>|</span>
    </span>
  )
}

export default TypingOverlay
