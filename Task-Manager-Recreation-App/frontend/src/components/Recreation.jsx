import React from 'react';
import { Container, Card, Alert, Button, Row, Col, Badge } from 'react-bootstrap';

const Recreation = () => {
  return (
    <div className="dashboard-container">
      <Container fluid className="py-4">
        <div className="dashboard-header mb-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="dashboard-title">Recreation Zone</h1>
              <p className="dashboard-subtitle text-muted">Take a break and have some fun with team games</p>
            </div>
            <Button className="btn-primary" disabled>
              <i className="bi bi-controller me-2"></i>
              Start Game
            </Button>
          </div>
        </div>

        <Row className="g-4">
          <Col lg={8}>
            <Card className="dashboard-card">
              <Card.Header className="dashboard-card-header">
                <h5 className="mb-0">
                  <i className="bi bi-joystick text-primary me-2"></i>
                  Gaming Hub
                </h5>
              </Card.Header>
              <Card.Body className="text-center py-5">
                <div className="mb-4">
                  <i className="bi bi-controller display-1 text-muted"></i>
                </div>
                <h4 className="text-muted mb-3">Games Coming Soon</h4>
                <p className="text-muted mb-4">
                  This recreation zone is being developed by <strong>Team Members 3 & 4</strong>. 
                  Get ready for some amazing games and team-building activities!
                </p>
                <Alert variant="info" className="text-start">
                  <strong>Planned Games & Activities:</strong>
                  <ul className="mb-0 mt-2">
                    <li>Multiplayer puzzle games</li>
                    <li>Team trivia challenges</li>
                    <li>Virtual icebreaker activities</li>
                    <li>Leaderboards and achievements</li>
                    <li>Daily challenges</li>
                  </ul>
                </Alert>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="dashboard-card">
              <Card.Header className="dashboard-card-header">
                <h5 className="mb-0">Game Categories</h5>
              </Card.Header>
              <Card.Body>
                <div className="game-category mb-3 p-3 border rounded">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-puzzle text-primary me-2"></i>
                      <span>Puzzle Games</span>
                    </div>
                    <Badge bg="secondary">Coming Soon</Badge>
                  </div>
                </div>
                
                <div className="game-category mb-3 p-3 border rounded">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-question-circle text-info me-2"></i>
                      <span>Trivia</span>
                    </div>
                    <Badge bg="secondary">Coming Soon</Badge>
                  </div>
                </div>

                <div className="game-category mb-3 p-3 border rounded">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-people text-success me-2"></i>
                      <span>Team Building</span>
                    </div>
                    <Badge bg="secondary">Coming Soon</Badge>
                  </div>
                </div>

                <div className="game-category p-3 border rounded">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-trophy text-warning me-2"></i>
                      <span>Challenges</span>
                    </div>
                    <Badge bg="secondary">Coming Soon</Badge>
                  </div>
                </div>
              </Card.Body>
            </Card>

            <Card className="dashboard-card mt-4">
              <Card.Header className="dashboard-card-header">
                <h5 className="mb-0">Leaderboard</h5>
              </Card.Header>
              <Card.Body className="text-center">
                <div className="mb-3">
                  <i className="bi bi-trophy display-4 text-muted"></i>
                </div>
                <h6 className="text-muted">No Games Yet</h6>
                <p className="text-muted small">
                  Start playing games to see your ranking here!
                </p>
              </Card.Body>
            </Card>

            <Card className="dashboard-card mt-4">
              <Card.Header className="dashboard-card-header">
                <h5 className="mb-0">Development Progress</h5>
              </Card.Header>
              <Card.Body>
                <div className="progress-item mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small>Game Design</small>
                    <small>30%</small>
                  </div>
                  <div className="progress" style={{height: '6px'}}>
                    <div className="progress-bar bg-warning" style={{width: '30%'}}></div>
                  </div>
                </div>
                
                <div className="progress-item mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small>Development</small>
                    <small>10%</small>
                  </div>
                  <div className="progress" style={{height: '6px'}}>
                    <div className="progress-bar bg-info" style={{width: '10%'}}></div>
                  </div>
                </div>
                
                <div className="progress-item">
                  <div className="d-flex justify-content-between mb-1">
                    <small>Testing</small>
                    <small>0%</small>
                  </div>
                  <div className="progress" style={{height: '6px'}}>
                    <div className="progress-bar bg-secondary" style={{width: '0%'}}></div>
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

export default Recreation;