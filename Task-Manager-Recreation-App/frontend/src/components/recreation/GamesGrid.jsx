import React, { useMemo, useState } from 'react';
import { Row, Col, Pagination } from 'react-bootstrap';
import GameCard from './GameCard';

export default function GamesGrid({ games = [], pageSize = 4, onPlay }) {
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
          <Col key={g.key} xs={12} md={6} lg={4} xl={3}>
            <GameCard {...g} onPlay={() => onPlay?.(g)} />
          </Col>
        ))}
      </Row>

      {games.length > pageSize && (
        <div className="d-flex justify-content-center mt-3">
          <Pagination>
            <Pagination.Prev disabled={page === 1} onClick={() => setPage((p) => p - 1)} />
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Pagination.Item key={n} active={n === page} onClick={() => setPage(n)}>
                {n}
              </Pagination.Item>
            ))}
            <Pagination.Next disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} />
          </Pagination>
        </div>
      )}
    </>
  );
}
