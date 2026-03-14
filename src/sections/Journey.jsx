import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'

const steps = [
  {
  title: 'Curiosity to Craft',
  body: 'Began with the core web technologies—HTML, CSS, and JavaScript—and quickly progressed to creating real-world interfaces while improving through hands-on development.',
},
{
  title: 'Backend & Data',
  body: 'Advanced into backend development using Node.js, Express, and MongoDB to build APIs, manage authentication systems, and develop data-driven application features.',
},
{
  title: 'Full-Stack Delivery',
  body: 'Focused on building scalable applications with clean architecture, efficient state management, and reliable deployment workflows for production-ready solutions.',
},
{
  title: 'AI Integration',
  body: 'Started incorporating AI capabilities into applications, including prompt engineering, automated workflows, and intelligent features that improve user experience and productivity.',
}
]

export default function Journey() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="journey" className="ha-section ha-section-alt">
      <Container className="py-5">
        <Row className="mb-4">
          <Col lg={8}>
            <motion.h2
              className="h3 fw-semibold mb-2"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              Experience / Journey
            </motion.h2>
            <motion.p
              className="text-body-secondary mb-0"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
            >
              From fundamentals to full-stack delivery—and now building AI-enhanced applications.
            </motion.p>
          </Col>
        </Row>

        <Row className="g-4">
          {steps.map((step, idx) => (
            <Col key={step.title} md={6}>
              <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : idx * 0.05 }}
                className="h-100"
              >
                <Card className="ha-card h-100">
                  <Card.Body>
                    <div className="ha-step-index mb-2">{String(idx + 1).padStart(2, '0')}</div>
                    <Card.Title className="h5 fw-semibold">{step.title}</Card.Title>
                    <Card.Text className="text-body-secondary mb-0">{step.body}</Card.Text>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}