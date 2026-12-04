import { useState } from "react";
import "./shipment-list.css";

const PAGE_SIZE = 5;

// Rendered by the /shipments route.
export function ShipmentList({ shipments, onOpen }: { shipments: { id: string; reference: string; driver: string; due: string }[]; onOpen: (id: string) => void }) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(shipments.length / PAGE_SIZE));
  const visible = shipments.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  return (
    <section className="shipments">
      <h1 className="shipments-title">Shipments</h1>
      <ul className="shipments-cards">
        {visible.map((shipment) => (
          <li key={shipment.id} className="shipment-card">
            <p className="shipment-reference">{shipment.reference}</p>
            <p className="shipment-meta">{shipment.driver}</p>
            <p className="shipment-meta shipment-due">{shipment.due}</p>
            <button className="shipment-open" onClick={() => onOpen(shipment.id)}>Open</button>
          </li>
        ))}
      </ul>
      <nav className="shipments-pager">
        <button className="shipment-open" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
        <span className="shipments-page">{page + 1} / {pages}</span>
        <button className="shipment-open" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>Next</button>
      </nav>
    </section>
  );
}
