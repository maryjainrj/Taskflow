// src/components/Dashboard.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Nav, Badge, ProgressBar } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  // Nested route check
  const hasChildRoute = pathname.startsWith('/dashboard/') && pathname !== '/dashboard';
  const isRouteActive = (path) => pathname.startsWith(path);

  // Prevents sidebar "Home" from staying active on child routes
  const computedActiveKey = hasChildRoute ? undefined : activeTab;

  // Sidebar handlers (no route changes for placeholder tabs)
  const goHome = () => {
    setActiveTab('overview');
    navigate('/dashboard');
  };

  const goMessages = () => {
    setActiveTab('messages');
    navigate('/dashboard');
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-layout">
        {/* Sidebar */}
        <div className="dashboard-sidebar">
          <div className="sidebar-section">
            <div className="sidebar-header">
              <div className="workspace-info">
                <div className="workspace-name">My Workspace</div>
                <small className="text-muted">Free plan</small>
              </div>
            </div>
          </div>

          <Nav className="sidebar-nav" activeKey={computedActiveKey}>
            <Nav.Item>
              <Nav.Link
                eventKey="overview"
                onClick={goHome}
                className={`sidebar-nav-link ${!hasChildRoute && activeTab === 'overview' ? 'active' : ''}`}
              >
                <i className="bi bi-house-door me-2"></i>
                Home
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                eventKey="messages"
                onClick={goMessages}
                className={`sidebar-nav-link ${!hasChildRoute && activeTab === 'messages' ? 'active' : ''}`}
              >
                <i className="bi bi-chat-dots me-2"></i>
                Messages
                <Badge bg="danger" className="ms-auto">3</Badge>
              </Nav.Link>
            </Nav.Item>

            {/* Nested: Recreation */}
            <Nav.Item>
              <Nav.Link
                onClick={() => navigate('/dashboard/recreation')}
                className={`sidebar-nav-link ${isRouteActive('/dashboard/recreation') ? 'active' : ''}`}
              >
                <i className="bi bi-controller me-2"></i>
                Recreation
              </Nav.Link>
            </Nav.Item>

            {/* Nested: Tasks */}
            <Nav.Item>
              <Nav.Link
                onClick={() => navigate('/dashboard/tasks')}
                className={`sidebar-nav-link ${isRouteActive('/dashboard/tasks') ? 'active' : ''}`}
              >
                <i className="bi bi-check-circle me-2"></i>
                Tasks
                <Badge bg="primary" className="ms-auto">12</Badge>
              </Nav.Link>
            </Nav.Item>
          </Nav>

          <div className="sidebar-section mt-4">
            <div className="sidebar-section-header">
              <span>Channels</span>
              <Button variant="link" size="sm" className="text-muted p-0">
                <i className="bi bi-plus-lg"></i>
              </Button>
            </div>
            <Nav className="sidebar-nav">
              <Nav.Item>
                <Nav.Link className="sidebar-nav-link">
                  <span className="channel-hash">#</span>
                  general
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link className="sidebar-nav-link">
                  <span className="channel-hash">#</span>
                  development
                  <Badge bg="success" className="ms-auto">2</Badge>
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link className="sidebar-nav-link">
                  <span className="channel-hash">#</span>
                  design
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </div>

          {/* Logout */}
          <div className="sidebar-section mt-auto">
            <div className="sidebar-logout">
              <Button
                variant="link"
                className="sidebar-logout-btn w-100 text-start"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Sign out
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-main">
          <div className="dashboard-content">
            {/* Overview */}
            {!hasChildRoute && activeTab === 'overview' && (
              <Container fluid>
                <div className="dashboard-header mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h1 className="dashboard-title">
                        Good morning, {currentUser?.email?.split('@')[0]}!
                      </h1>
                      <p className="dashboard-subtitle text-muted">
                        Here's what's happening with your projects today.
                      </p>
                    </div>
                    <Button className="btn-primary">
                      <i className="bi bi-plus-lg me-2"></i>
                      New Project
                    </Button>
                  </div>
                </div>

                <Row className="g-4">
                  {/* Stats */}
                  <Col lg={3} md={6}>
                    <Card className="dashboard-stat-card">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h3 className="stat-number">24</h3>
                            <p className="stat-label text-muted">Active Tasks</p>
                            <small className="text-success">
                              <i className="bi bi-arrow-up me-1"></i>
                              12% from last week
                            </small>
                          </div>
                          <div className="stat-icon bg-primary">
                            <i className="bi bi-check-circle"></i>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col lg={3} md={6}>
                    <Card className="dashboard-stat-card">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h3 className="stat-number">5</h3>
                            <p className="stat-label text-muted">Recreation</p>
                            <small className="text-info">
                              <i className="bi bi-arrow-right me-1"></i>
                              Relax before your next task
                            </small>
                          </div>
                          <div className="stat-icon bg-info">
                            <i className="bi bi-controller"></i>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col lg={3} md={6}>
                    <Card className="dashboard-stat-card">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h3 className="stat-number">156</h3>
                            <p className="stat-label text-muted">Messages</p>
                            <small className="text-warning">
                              <i className="bi bi-exclamation-triangle me-1"></i>
                              3 unread
                            </small>
                          </div>
                          <div className="stat-icon bg-warning">
                            <i className="bi bi-chat-dots"></i>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col lg={3} md={6}>
                    <Card className="dashboard-stat-card">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h3 className="stat-number">92%</h3>
                            <p className="stat-label text-muted">Completion Rate</p>
                            <small className="text-success">
                              <i className="bi bi-arrow-up me-1"></i>
                              5% improvement
                            </small>
                          </div>
                          <div className="stat-icon bg-success">
                            <i className="bi bi-graph-up"></i>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Row className="g-4 mt-2">
                  {/* Recent Projects */}
                  <Col lg={8}>
                    <Card className="dashboard-card">
                      <Card.Header className="dashboard-card-header">
                        <h5 className="mb-0">Recent Projects</h5>
                        <Button variant="link" size="sm">View all</Button>
                      </Card.Header>
                      <Card.Body className="p-0">
                        <div className="project-list">
                          <div className="project-item">
                            <div className="d-flex align-items-center justify-content-between p-3">
                              <div className="d-flex align-items-center">
                                <div className="project-icon bg-primary me-3">
                                  <i className="bi bi-laptop"></i>
                                </div>
                                <div>
                                  <h6 className="mb-1">Website Redesign</h6>
                                  <small className="text-muted">Updated 2 hours ago</small>
                                </div>
                              </div>
                              <div className="d-flex align-items-center">
                                <ProgressBar
                                  now={75}
                                  className="me-3"
                                  style={{ width: '100px', height: '6px' }}
                                />
                                <Badge bg="success">In Progress</Badge>
                              </div>
                            </div>
                          </div>

                          <div className="project-item">
                            <div className="d-flex align-items-center justify-content-between p-3">
                              <div className="d-flex align-items-center">
                                <div className="project-icon bg-info me-3">
                                  <i className="bi bi-phone"></i>
                                </div>
                                <div>
                                  <h6 className="mb-1">Mobile App Development</h6>
                                  <small className="text-muted">Updated 5 hours ago</small>
                                </div>
                              </div>
                              <div className="d-flex align-items-center">
                                <ProgressBar
                                  now={45}
                                  className="me-3"
                                  style={{ width: '100px', height: '6px' }}
                                />
                                <Badge bg="warning">Planning</Badge>
                              </div>
                            </div>
                          </div>

                          <div className="project-item">
                            <div className="d-flex align-items-center justify-content-between p-3">
                              <div className="d-flex align-items-center">
                                <div className="project-icon bg-success me-3">
                                  <i className="bi bi-graph-up"></i>
                                </div>
                                <div>
                                  <h6 className="mb-1">Marketing Campaign</h6>
                                  <small className="text-muted">Updated 1 day ago</small>
                                </div>
                              </div>
                              <div className="d-flex align-items-center">
                                <ProgressBar
                                  now={100}
                                  variant="success"
                                  className="me-3"
                                  style={{ width: '100px', height: '6px' }}
                                />
                                <Badge bg="success">Completed</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>

                  {/* Team Activity */}
                  <Col lg={4}>
                    <Card className="dashboard-card">
                      <Card.Header className="dashboard-card-header">
                        <h5 className="mb-0">Team Activity</h5>
                      </Card.Header>
                      <Card.Body>
                        <div className="activity-list">
                          <div className="activity-item">
                            <div className="activity-avatar bg-primary">JD</div>
                            <div className="activity-content">
                              <p className="mb-1"><strong>John Doe</strong> completed a task</p>
                              <small className="text-muted">2 minutes ago</small>
                            </div>
                          </div>
                          <div className="activity-item">
                            <div className="activity-avatar bg-success">SM</div>
                            <div className="activity-content">
                              <p className="mb-1"><strong>Sarah Miller</strong> added a comment</p>
                              <small className="text-muted">15 minutes ago</small>
                            </div>
                          </div>
                          <div className="activity-item">
                            <div className="activity-avatar bg-info">RJ</div>
                            <div className="activity-content">
                              <p className="mb-1"><strong>Robert Johnson</strong> updated project timeline</p>
                              <small className="text-muted">1 hour ago</small>
                            </div>
                          </div>
                          <div className="activity-item">
                            <div className="activity-avatar bg-warning">EM</div>
                            <div className="activity-content">
                              <p className="mb-1"><strong>Emily Chen</strong> created new task</p>
                              <small className="text-muted">3 hours ago</small>
                            </div>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                {/* Extras */}
                <Row className="g-4 mt-2">
                  <Col lg={6}>
                    <Card className="dashboard-card">
                      <Card.Header className="dashboard-card-header">
                        <h5 className="mb-0">Quick Actions</h5>
                      </Card.Header>
                      <Card.Body>
                        <div className="d-grid gap-2">
                          <Button variant="outline-primary" className="text-start">
                            <i className="bi bi-plus-circle me-2"></i>
                            Create New Task
                          </Button>
                          <Button variant="outline-secondary" className="text-start">
                            <i className="bi bi-calendar-plus me-2"></i>
                            Schedule Meeting
                          </Button>
                          <Button variant="outline-info" className="text-start">
                            <i className="bi bi-upload me-2"></i>
                            Upload Document
                          </Button>
                          <Button variant="outline-success" className="text-start">
                            <i className="bi bi-people me-2"></i>
                            Invite Team Member
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col lg={6}>
                    <Card className="dashboard-card">
                      <Card.Header className="dashboard-card-header">
                        <h5 className="mb-0">Upcoming Deadlines</h5>
                      </Card.Header>
                      <Card.Body>
                        <div className="deadline-list">
                          <div className="deadline-item d-flex justify-content-between align-items-center py-2">
                            <div>
                              <h6 className="mb-1">UI Design Review</h6>
                              <small className="text-muted">Website Redesign</small>
                            </div>
                            <Badge bg="danger">Today</Badge>
                          </div>
                          <div className="deadline-item d-flex justify-content-between align-items-center py-2">
                            <div>
                              <h6 className="mb-1">Client Presentation</h6>
                              <small className="text-muted">Marketing Campaign</small>
                            </div>
                            <Badge bg="warning">Tomorrow</Badge>
                          </div>
                          <div className="deadline-item d-flex justify-content-between align-items-center py-2">
                            <div>
                              <h6 className="mb-1">Sprint Planning</h6>
                              <small className="text-muted">Mobile App Development</small>
                            </div>
                            <Badge bg="info">3 days</Badge>
                          </div>
                          <div className="deadline-item d-flex justify-content-between align-items-center py-2">
                            <div>
                              <h6 className="mb-1">Code Review</h6>
                              <small className="text-muted">Backend API</small>
                            </div>
                            <Badge bg="secondary">1 week</Badge>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Container>
            )}

            {/* Placeholder tab content */}
            {!hasChildRoute && activeTab !== 'overview' && (
              <Container fluid>
                <div className="dashboard-header mb-4">
                  <h1 className="dashboard-title">
                    {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                  </h1>
                  <p className="dashboard-subtitle text-muted">This section is under development.</p>
                </div>
                <Card className="dashboard-card">
                  <Card.Body className="text-center py-5">
                    <i className="bi bi-wrench fs-1 text-muted mb-3"></i>
                    <h5 className="text-muted">Coming Soon</h5>
                    <p className="text-muted">We're working hard to bring you this feature.</p>
                  </Card.Body>
                </Card>
              </Container>
            )}

            {/* Nested pages */}
            {hasChildRoute && <Outlet />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
