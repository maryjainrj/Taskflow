import React, { useMemo, useState } from 'react';
import { Row, Col, Pagination } from 'react-bootstrap';
import GameCard from './GameCard';

export default function GamesGrid({ games = [], pageSize = 3, onPlay }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(games.length / pageSize));

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return games.slice(start, start + pageSize);
  }, [games, page, pageSize]);

  return (
    <>
      <Row className="g-3">
        {pageItems.map((g) => (
          <Col key={g.key} md={6} lg={4}>
            <GameCard 
              key={g.key}
              title={g.title}
              subtitle={g.subtitle}
              status={g.status}
              badges={g.badges}
              onPlay={() => onPlay?.(g)} 
            />
          </Col>
        ))}
      </Row>

      {games.length > pageSize && (
        <div className="d-flex justify-content-center mt-4">
          <Pagination size="sm">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Pagination.Item key={n} active={n === page} onClick={() => setPage(n)}>
                {n}
              </Pagination.Item>
            ))}
          </Pagination>
        </div>
      )}
    </>
  );
}