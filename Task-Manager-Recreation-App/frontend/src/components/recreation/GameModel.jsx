import React, { Suspense } from 'react';
import { Modal, Spinner } from 'react-bootstrap';

/** Uses your default modal + content inside */
export default function GameModal({ title, show, onHide, children }) {
  return (
    <Modal show={show} onHide={onHide} centered size="md">
      <Modal.Header closeButton>
        <Modal.Title className="h5">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Suspense fallback={<div className="text-center p-4"><Spinner animation="border" /></div>}>
          {children}
        </Suspense>
      </Modal.Body>
    </Modal>
  );
}
