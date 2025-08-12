import React, { lazy, useEffect, useMemo, useState, Suspense } from 'react';
import { Row, Col, Card, Button, Badge, ProgressBar } from 'react-bootstrap';
import GameModal from './recreation/GameModel';
import { useRecreationStats } from '../contexts/RecreationStatsContext';

const TicTacToe = lazy(() => import('./recreation/TicTacToe'));
const Hangman = lazy(() => import('./recreation/Hangman'));

export default function Recreation() {
  const [active, setActive] = useState(null);
  const show = Boolean(active);

  // Wins
  const { getWins, listenWins, ready, uid } = useRecreationStats();
  const [tttWins, setTttWins] = useState(0);
  const [rpsWins, setRpsWins] = useState(0);
  const [winRate, setWinRate] = useState(0);

  // Realtime wins
  useEffect(() => {
    if (!ready || !uid) return;

    const fetchWins = async () => {
      try {
        const ttt = await getWins('ticTacToe');
        const rps = await getWins('rockPaperScissors');
        setTttWins(ttt);
        setRpsWins(rps);
        const totalGames = ttt + rps + 10; // Avoid division by zero
        setWinRate(Math.round((ttt + rps) / totalGames * 100));
      } catch (error) {
        console.error('Error fetching wins:', error);
      }
    };

    fetchWins();

    const offA = listenWins('ticTacToe', setTttWins);
    const offB = listenWins('rockPaperScissors', setRpsWins);
    return () => {
      offA && offA();
      offB && offB();
    };
  }, [ready, uid, getWins, listenWins]);

  // Games
  const games = useMemo(() => [
    { key: 'ticTacToe', title: 'Tic Tac Toe', subtitle: 'Play vs CPU or Local', status: 'Ready', badges: ['Strategy', 'Quick'] },
    { key: 'rockPaperScissors', title: 'Rock, Paper, Scissors', subtitle: 'Best of 5', status: 'Under Construction', badges: ['Coming Soon'] },
    { key: 'memory', title: 'Memory Match', subtitle: 'Card pairs', status: 'Under Construction', badges: ['Coming Soon'] },
    { key: 'hangman', title: 'Hangman', subtitle: 'Word guessing', status: 'Ready', badges: ['Puzzle', 'Quick'] },
    { key: 'connect4', title: 'Connect Four', subtitle: 'Line up 4', status: 'Under Construction', badges: ['Coming Soon'] },
  ], []);

  // Modal render
  const renderActive = () => {
    if (!active) return null;
    switch (active.key) {
      case 'ticTacToe':
        return <TicTacToe />;
      case 'hangman':
        return <Hangman />;
      default:
        return null;
    }
  };

  return (
    <div className="recreation-container">
      {/* Header */}
      <div className="dashboard-header mb-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap">
          <div className="mb-2 mb-md-0">
            <h1 className="dashboard-title">Recreation Zone</h1>
            <p className="dashboard-subtitle text-muted mb-0">Take a break and recharge with quick games.</p>
          </div>
          <Button className="btn-primary" aria-label="View Achievements">
            <i className="bi bi-trophy me-2" aria-hidden="true"></i>
            Achievements
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <Row className="g-3 mb-4">
        <Col lg={3} sm={6}>
          <Card className="dashboard-stat-card h-100">
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="stat-number mb-1">{tttWins}</h3>
                  <p className="stat-label text-muted mb-1">TTT Wins</p>
                  <small className="text-success"><i className="bi bi-trophy me-1" aria-hidden="true"></i>Personal best</small>
                </div>
                <div className="stat-icon bg-success"><i className="bi bi-grid-3x3" aria-hidden="true"></i></div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} sm={6}>
          <Card className="dashboard-stat-card h-100">
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="stat-number mb-1">{rpsWins}</h3>
                  <p className="stat-label text-muted mb-1">RPS Wins</p>
                  <small className="text-info"><i className="bi bi-hand-thumbs-up me-1" aria-hidden="true"></i>Keep going</small>
                </div>
                <div className="stat-icon bg-info"><i className="bi bi-hand-index" aria-hidden="true"></i></div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} sm={6}>
          <Card className="dashboard-stat-card h-100">
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="stat-number mb-1">{games.length}</h3>
                  <p className="stat-label text-muted mb-1">Games</p>
                  <small className="text-primary"><i className="bi bi-controller me-1" aria-hidden="true"></i>Ready to play</small>
                </div>
                <div className="stat-icon bg-primary"><i className="bi bi-collection" aria-hidden="true"></i></div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} sm={6}>
          <Card className="dashboard-stat-card h-100">
            <Card.Body className="p-3">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="stat-number mb-1">{winRate}%</h3>
                  <p className="stat-label text-muted mb-1">Win Rate</p>
                  <small className="text-success"><i className="bi bi-arrow-up me-1" aria-hidden="true"></i>Improving</small>
                </div>
                <div className="stat-icon bg-warning"><i className="bi bi-graph-up" aria-hidden="true"></i></div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        {/* Games */}
        <Col lg={8}>
          <Card className="dashboard-card mb-4">
            <Card.Header className="dashboard-card-header">
              <h5 className="mb-0">Available Games</h5>
              <Button variant="link" size="sm" className="p-0" aria-label="View all games">View all</Button>
            </Card.Header>
            <Card.Body className="p-4">
              <Row className="g-3">
                {games.slice(0, 4).map((game) => (
                  <Col md={6} key={game.key}>
                    <Card className={`game-card h-100 ${game.status === 'Ready' ? 'game-card-ready' : 'game-card-disabled'}`}>
                      <Card.Body className="p-3 d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <div className="flex-grow-1">
                            <h6 className="card-title mb-1">{game.title}</h6>
                            <p className="card-text text-muted small mb-2">{game.subtitle}</p>
                          </div>
                          <Badge bg={game.status === 'Ready' ? 'success' : 'secondary'}>
                            {game.status === 'Ready' ? 'Ready' : 'Coming Soon'}
                          </Badge>
                        </div>
                        <div className="mb-3">
                          {game.badges.map((badge, idx) => (
                            <Badge key={idx} className="me-1 badge-outline" style={{ fontSize: '0.7rem' }}>
                              {badge}
                            </Badge>
                          ))}
                        </div>
                        <div className="mt-auto">
                          {game.status === 'Ready' ? (
                            <Button
                              variant="primary"
                              size="sm"
                              className="w-100"
                              onClick={() => setActive({ key: game.key, title: game.title })}
                              aria-label={`Play ${game.title}`}
                            >
                              <i className="bi bi-play-fill me-1" aria-hidden="true"></i>Play Now
                            </Button>
                          ) : (
                            <Button variant="outline-secondary" size="sm" className="w-100" disabled aria-disabled="true">
                              <i className="bi bi-clock me-1" aria-hidden="true"></i>Coming Soon
                            </Button>
                          )}
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>

          {/* Game Progress */}
          <Card className="dashboard-card">
            <Card.Header className="dashboard-card-header">
              <h5 className="mb-0">Game Progress</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="project-list">
                <div className="project-item p-3 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <div className="project-icon bg-success me-3"><i className="bi bi-grid-3x3" aria-hidden="true"></i></div>
                    <div>
                      <h6 className="mb-1">Tic Tac Toe Mastery</h6>
                      <small className="text-muted">Win 10 games</small>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <ProgressBar now={(tttWins / 10) * 100} className="me-3" style={{ width: '100px', height: '6px' }} aria-label="Tic Tac Toe progress" />
                    <Badge bg="success">{tttWins}/10</Badge>
                  </div>
                </div>
                <div className="project-item p-3 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <div className="project-icon bg-info me-3"><i className="bi bi-hand-index" aria-hidden="true"></i></div>
                    <div>
                      <h6 className="mb-1">RPS Champion</h6>
                      <small className="text-muted">Win 5 matches</small>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <ProgressBar now={(rpsWins / 5) * 100} className="me-3" style={{ width: '100px', height: '6px' }} aria-label="RPS progress" />
                    <Badge bg="info">{rpsWins}/5</Badge>
                  </div>
                </div>
                <div className="project-item p-3 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <div className="project-icon bg-warning me-3"><i className="bi bi-collection" aria-hidden="true"></i></div>
                    <div>
                      <h6 className="mb-1">Game Explorer</h6>
                      <small className="text-muted">Try all games</small>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <ProgressBar now={20} className="me-3" style={{ width: '100px', height: '6px' }} aria-label="Game Explorer progress" />
                    <Badge bg="warning">1/5</Badge>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Sidebar */}
        <Col lg={4}>
          <Card className="dashboard-card mb-4">
            <Card.Header className="dashboard-card-header"><h5 className="mb-0">Quick Actions</h5></Card.Header>
            <Card.Body className="p-3">
              <div className="d-grid gap-2">
                <Button
                  variant="outline-primary"
                  className="text-start py-2"
                  onClick={() => setActive({ key: 'ticTacToe', title: 'Tic Tac Toe' })}
                  aria-label="Quick Play Tic Tac Toe"
                >
                  <i className="bi bi-play-circle me-2" aria-hidden="true"></i>Quick Play
                </Button>
                <Button variant="outline-secondary" className="text-start py-2" aria-label="View Leaderboard">
                  <i className="bi bi-trophy me-2" aria-hidden="true"></i>Leaderboard
                </Button>
                <Button variant="outline-info" className="text-start py-2" aria-label="Game Settings">
                  <i className="bi bi-gear me-2" aria-hidden="true"></i>Settings
                </Button>
                <Button variant="outline-success" className="text-start py-2" aria-label="How to Play">
                  <i className="bi bi-question-circle me-2" aria-hidden="true"></i>How to Play
                </Button>
              </div>
            </Card.Body>
          </Card>

          <Card className="dashboard-card mb-4">
            <Card.Header className="dashboard-card-header"><h5 className="mb-0">Categories</h5></Card.Header>
            <Card.Body className="p-3">
              <div className="activity-list">
                <div className="activity-item mb-3">
                  <div className="activity-avatar bg-primary"><i className="bi bi-grid-3x3" aria-hidden="true"></i></div>
                  <div className="activity-content"><p className="mb-1"><strong>Strategy</strong></p><small className="text-muted">1 available</small></div>
                  <Badge bg="success">Ready</Badge>
                </div>
                <div className="activity-item mb-3">
                  <div className="activity-avatar bg-info"><i className="bi bi-hand-index" aria-hidden="true"></i></div>
                  <div className="activity-content"><p className="mb-1"><strong>Quick Games</strong></p><small className="text-muted">1 coming</small></div>
                  <Badge bg="warning">Development</Badge>
                </div>
                <div className="activity-item mb-3">
                  <div className="activity-avatar bg-success"><i className="bi bi-puzzle" aria-hidden="true"></i></div>
                  <div className="activity-content"><p className="mb-1"><strong>Puzzles</strong></p><small className="text-muted">2 coming</small></div>
                  <Badge bg="secondary">Soon</Badge>
                </div>
                <div className="activity-item">
                  <div className="activity-avatar bg-warning"><i className="bi bi-people" aria-hidden="true"></i></div>
                  <div className="activity-content"><p className="mb-1"><strong>Team Building</strong></p><small className="text-muted">1 coming</small></div>
                  <Badge bg="secondary">Soon</Badge>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card className="dashboard-card">
            <Card.Header className="dashboard-card-header"><h5 className="mb-0">Recent Activity</h5></Card.Header>
            <Card.Body className="p-3">
              <div className="deadline-list">
                <div className="deadline-item d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div><h6 className="mb-1 fs-6">Tic Tac Toe Victory</h6><small className="text-muted">Beat CPU on Hard</small></div>
                  <Badge bg="success">Now</Badge>
                </div>
                <div className="deadline-item d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div><h6 className="mb-1 fs-6">Achievement Unlocked</h6><small className="text-muted">Strategy Master</small></div>
                  <Badge bg="warning">5m</Badge>
                </div>
                <div className="deadline-item d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div><h6 className="mb-1 fs-6">Game Session</h6><small className="text-muted">Break time started</small></div>
                  <Badge bg="info">15m</Badge>
                </div>
                <div className="deadline-item d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div><h6 className="mb-1 fs-6">Personal Best</h6><small className="text-muted">Fastest TTT win</small></div>
                  <Badge bg="secondary">1h</Badge>
                </div>
                <div className="deadline-item d-flex justify-content-between align-items-center py-2">
                  <div><h6 className="mb-1 fs-6">Challenge Done</h6><small className="text-muted">3 win streak</small></div>
                  <Badge bg="primary">2h</Badge>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Suspense fallback={<div style={{ background: '#fff', color: '#212529', textAlign: 'center', padding: '20px' }}>Loading game...</div>}>
        <GameModal title={active?.title ?? ''} show={show} onHide={() => setActive(null)}>
          {renderActive()}
        </GameModal>
      </Suspense>
    </div>
  );
}