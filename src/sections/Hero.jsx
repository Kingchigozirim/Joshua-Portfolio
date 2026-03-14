import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'
import Stack from 'react-bootstrap/Stack'
import Badge from 'react-bootstrap/Badge'
import heroImg from '../assets/portfolio.jpeg'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.6, delay },
  })

  return (
    <section id="top" className="ha-hero">
      <Container className="py-5 py-lg-6">
        <Row className="align-items-center g-4 g-lg-5">
          <Col lg={7}>
            

            <motion.h1 className="display-5 fw-semibold mt-3 mb-2" {...fadeUp(0.05)}>
              Joshua Chika
            </motion.h1>
            <motion.p className="lead text-body-secondary mb-3" {...fadeUp(0.1)}>
              Full-Stack Developer Exploring AI Technologies
            </motion.p>

           
            <motion.div {...fadeUp(0.2)}>
              <Stack direction="horizontal" gap={2} className="flex-wrap">
                <Button href="#projects" variant="primary">
                  View Projects
                </Button>
                <Button href="#contact" variant="outline-primary">
                  Contact Me
                </Button>
                <Button
                  href="../assets/FSD Updated Cv.pdf"
                  variant="outline-secondary"
                  download
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV
                </Button>
                 <motion.p className="ha-hero-summary mb-4" {...fadeUp(0.15)}>
             I specialize in building modern, scalable web applications using full-stack technologies. My approach combines clean code, efficient system architecture, and user-centered design to deliver reliable and high-performing digital products. I also integrate AI-driven solutions into applications to automate processes, enhance user experiences, and unlock smarter functionality. Through continuous learning and practical implementation, I focus on developing solutions that are not only technically sound but also provide real, measurable value for businesses and users.
            </motion.p>

              </Stack>
            </motion.div>
          </Col>

          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.7 }}
              className="ha-hero-card"
            >
              <img
                src={heroImg}
                className="img-fluid ha-hero-image"
                alt="Joshua Chika"
                loading="eager"
                decoding="async"
              />
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}