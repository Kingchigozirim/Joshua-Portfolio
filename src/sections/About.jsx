import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import ListGroup from 'react-bootstrap/ListGroup'

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="about" className="ha-section">
      <Container className="py-5">
        <Row className="align-items-start g-4">
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              <h2 className="h3 fw-semibold mb-3">About Me</h2>
              <p className="text-body-secondary mb-3">
                I’m Joshua Chika, a full-stack developer with a strong passion for turning 
                creative ideas into dependable and user-focused applications. I enjoy building 
                across the entire technology stack, from crafting clean and engaging front-end
                 interfaces to developing secure and resilient backend systems. 
                I’m especially enthusiastic about incorporating AI-powered capabilities into 
                applications to enhance functionality, improve user experiences, and make workflows more efficient.
              </p>
              <p className="mb-0">
                I believe in building with clarity, focusing on meaningful metrics, 
                and improving through continuous iteration. Every problem I encounter is approached with curiosity, 
                analytical thinking, and a commitment to creating solutions that deliver real value.
              </p>
            </motion.div>
          </Col>

          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
            >
              <Card className="ha-card">
  <Card.Body>
    <Card.Title className="h5 fw-semibold mb-3">What I Do</Card.Title>
    <ListGroup variant="flush">
      <ListGroup.Item className="px-0">
        Build modern, responsive user interfaces with a focus on performance and usability
      </ListGroup.Item>
      <ListGroup.Item className="px-0">
        Develop scalable backend systems and manage efficient database structures
      </ListGroup.Item>
      <ListGroup.Item className="px-0">
        Integrate APIs and create secure, data-driven application workflows
      </ListGroup.Item>
      <ListGroup.Item className="px-0">
        Design AI-powered features and automation tools to enhance productivity
      </ListGroup.Item>
    </ListGroup>
  </Card.Body>
</Card>
              
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}