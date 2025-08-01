import React from 'react';
import { Container, Card, Alert, Button, Row, Col } from 'react-bootstrap';

const Tasks = () => {
  return (
    <div className="dashboard-container">
      <Container fluid className="py-4">
        <div className="dashboard-header mb-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="dashboard-title">Task Management</h1>
              <p className="dashboard-subtitle text-muted">Organize and track your tasks efficiently</p>
            </div>
            <Button className="btn-primary">
              <i className="bi bi-plus-lg me-2"></i>
              New Task
            </Button>
          </div>
        </div>

        <Row className="g-4">
          <Col lg={8}>
            <Card className="dashboard-card">
              <Card.Header className="dashboard-card-header">
                <h5 className="mb-0">
                  <i className="bi bi-exclamation-triangle-fill text-warning me-2"></i>
                  Under Development
                </h5>
              </Card.Header>
              <Card.Body className="text-center py-5">
                <div className="mb-4">
                  <i className="bi bi-tools display-1 text-muted"></i>
                </div>
                <h4 className="text-muted mb-3">Task Management Coming Soon</h4>
                <p className="text-muted mb-4">
                  This section is being developed by <strong>Team Member 2</strong>. 
                  It will include features for creating, organizing, and tracking tasks.
                </p>
                <Alert variant="info" className="text-start">
                  <strong>Planned Features:</strong>
                  <ul className="mb-0 mt-2">
                    <li>Create and edit tasks</li>
                    <li>Set priorities and due dates</li>
                    <li>Task categories and labels</li>
                    <li>Progress tracking</li>
                    <li>Team collaboration</li>
                  </ul>
                </Alert>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="dashboard-card">
              <Card.Header className="dashboard-card-header">
                <h5 className="mb-0">Quick Stats</h5>
              </Card.Header>
              <Card.Body>
                <div className="text-center mb-3">
                  <i className="bi bi-clipboard-check display-4 text-primary"></i>
                </div>
                <div className="stat-item text-center mb-3">
                  <h3 className="stat-number text-muted">--</h3>
                  <p className="stat-label text-muted">Total Tasks</p>
                </div>
                <div className="stat-item text-center mb-3">
                  <h3 className="stat-number text-muted">--</h3>
                  <p className="stat-label text-muted">Completed</p>
                </div>
                <div className="stat-item text-center">
                  <h3 className="stat-number text-muted">--%</h3>
                  <p className="stat-label text-muted">Progress</p>
                </div>
              </Card.Body>
            </Card>

            <Card className="dashboard-card mt-4">
              <Card.Header className="dashboard-card-header">
                <h5 className="mb-0">Development Timeline</h5>
              </Card.Header>
              <Card.Body>
                <div className="timeline-item d-flex align-items-center mb-3">
                  <div className="timeline-dot bg-warning me-3"></div>
                  <div>
                    <h6 className="mb-1">Planning Phase</h6>
                    <small className="text-muted">In Progress</small>
                  </div>
                </div>
                <div className="timeline-item d-flex align-items-center mb-3">
                  <div className="timeline-dot bg-secondary me-3"></div>
                  <div>
                    <h6 className="mb-1">Development</h6>
                    <small className="text-muted">Coming Soon</small>
                  </div>
                </div>
                <div className="timeline-item d-flex align-items-center">
                  <div className="timeline-dot bg-secondary me-3"></div>
                  <div>
                    <h6 className="mb-1">Testing & Launch</h6>
                    <small className="text-muted">Planned</small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Tasks;