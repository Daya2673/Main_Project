import { useEffect, useState } from "react";
import { Card, Col, Row } from "react-bootstrap";
import api from "../api";

export default function Dashboard() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    api.get("/tourist-places").then((res) => setPlaces(res.data)).catch(() => {});
  }, []);

  return (
    <>
      <h3 className="mb-4">Dashboard</h3>
      <Row>
        <Col md={4}>
          <Card body className="shadow-sm">
            <div className="text-muted">Total Tourist Places</div>
            <h2>{places.length}</h2>
          </Card>
        </Col>
        <Col md={4}>
          <Card body className="shadow-sm">
            <div className="text-muted">Featured</div>
            <h2>{places.filter((p) => p.isFeatured).length}</h2>
          </Card>
        </Col>
        <Col md={4}>
          <Card body className="shadow-sm">
            <div className="text-muted">Active</div>
            <h2>{places.filter((p) => p.isActive).length}</h2>
          </Card>
        </Col>
      </Row>
    </>
  );
}