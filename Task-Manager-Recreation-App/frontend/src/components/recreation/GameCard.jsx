import React from 'react';
import { Card, Button } from 'react-bootstrap';

export default function GameCard({ title, subtitle, status = 'Ready', onPlay }) {
  const isReady = status === 'Ready';
  return (
    <Card className="dashboard-card h-100">
      <Card.Body className="d-flex flex-column">
        <Card.Title className="mb-3">{title}</Card.Title>
        <Card.Subtitle className="text-muted mb-3">{subtitle}</Card.Subtitle>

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