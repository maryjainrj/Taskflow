import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';

/** Reusable tile that uses your dashboard card style */
export default function GameCard({ title, subtitle, status = 'Ready', badges = [], onPlay }) {
  const isReady = status === 'Ready';
  return (
    <Card className="dashboard-card h-100">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="mb-0">{title}</Card.Title>
          <Badge bg={isReady ? 'success' : 'light'} text={isReady ? undefined : 'dark'}>
            {isReady ? 'Ready' : 'Coming Soon'}
          </Badge>
        </div>

        <Card.Subtitle className="text-muted mb-3">{subtitle}</Card.Subtitle>

        {badges?.length > 0 && (
          <div className="mb-3 d-flex flex-wrap gap-2">
            {badges.map((b) => (
              <Badge key={b} bg="light" text="dark" className="text-uppercase">{b}</Badge>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <Button
            variant={isReady ? 'primary' : 'secondary'}
            disabled={!isReady}
            onClick={isReady ? onPlay : undefined}
          >
            {isReady ? 'Play' : 'Coming Soon'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
