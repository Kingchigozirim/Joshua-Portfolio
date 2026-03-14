import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Stack from 'react-bootstrap/Stack'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'


export default function Footer() {
  return (
    <footer className="ha-footer border-top">
      <Container className="py-4">
        <Row className="align-items-center g-3">
          <Col md={6}>
            <div className="small text-body-secondary">
              © {new Date().getFullYear()} Joshua Chika. All rights reserved.
            </div>
          </Col>
          <Col md={3} className="d-flex justify-content-md-end">
            <Stack direction="horizontal" gap={3}>
              <a
                href="https://github.com/kingchigozirim"
                target="_blank"
                rel="noreferrer"
                className="ha-social"
                aria-label="GitHub"
              >
                <FiGithub aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/chika-joshua-360418385/"
                target="_blank"
                rel="noreferrer"
                className="ha-social"
                aria-label="LinkedIn"
              >
                <FiLinkedin aria-hidden="true" />
              </a>
              <a
                href="https://x.com/chika7_joshua?s=11"
                target="_blank"
                rel="noreferrer"
                className="ha-social"
                aria-label="Twitter / X"
              >
                <FaXTwitter aria-hidden="true" />
              </a>
            </Stack>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}