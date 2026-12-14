import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

interface TypingOverlayProps {
  esp?: boolean
}

const TypingOverlay = ({ esp = false }: TypingOverlayProps) => {
  const toRotate_esp = [
    "Desarrolladora _FullStack",
    "QA _Tester",
    "QA _Automation",
    "Desarrolladora _Frontend",
    "Desarrolladora _Backend"
  ];

  const toRotate = [
    "FullStack _Developer",
    "QA _Tester",
    "QA _Automation",
    "Frontend _Developer",
    "Backend _Developer"
  ];

  const [text, setText] = useState('');
  const [delta, setDelta] = useState(200 - Math.random() * 100);
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const period = 2000;

  useEffect(() => {
    const ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
    // El intervalo se reinicia en cada cambio de texto a propósito; tick lee el estado del render actual.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const tick = () => {
    const i = loopNum % (esp ? toRotate_esp.length : toRotate.length);
    const fullText = esp ? toRotate_esp[i] : toRotate[i];

    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText === '' ? '_' : updatedText);

    if (isDeleting) {
      setDelta(prevDelta => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(200);
    }
  };

  return (
    <Container fluid className="p-0 m-0">
      <Row className="m-0">
        <Col xs="auto" className="p-0">
          <span className="typing-text">
            {text}
            <span className="cursor">|</span>
          </span>
        </Col>
      </Row>
    </Container>
  );
};

export default TypingOverlay;