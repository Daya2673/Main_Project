import { useEffect, useState } from "react";
import { Badge, Button, Card, Col, Row, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString() : "-");

export default function TouristPackageView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [p, setP] = useState(null);

  useEffect(() => {
    api.get(`/tourist-packages/${id}`).then((res) => setP(res.data));
  }, [id]);

  if (!p) return <div className="text-center p-5"><Spinner /></div>;

  const Row2 = ({ label, value }) => (
    <div className="d-flex border-bottom py-2">
      <div className="text-muted" style={{ width: 180 }}>{label}</div>
      <div className="fw-medium">{value || "-"}</div>
    </div>
  );

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">{p.title}</h3>
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" onClick={() => navigate("/tourist-packages")}>← Back</Button>
          <Button variant="warning" className="text-white" onClick={() => navigate(`/tourist-packages/edit/${p._id}`)}>Edit</Button>
        </div>
      </div>

      <Card className="shadow-sm">
        <Card.Body>
          <Row>
            <Col md={5}>
              {p.imageUrl && <img src={p.imageUrl} alt={p.title} className="img-fluid rounded mb-3" />}
              <div>
                <Badge bg={p.isActive ? "success" : "secondary"} className="me-2">{p.isActive ? "Active" : "Inactive"}</Badge>
                {p.isFeatured && <Badge bg="warning">Featured</Badge>}
              </div>
            </Col>
            <Col md={7}>
              <Row2 label="Destination" value={p.destination} />
              <Row2 label="Category" value={p.category} />
              <Row2 label="Duration" value={`${p.durationDays} Days / ${p.durationNights} Nights`} />
              <Row2 label="Price" value={`₹${p.price.toLocaleString()}`} />
              <Row2 label="Discount Price" value={p.discountPrice ? `₹${p.discountPrice.toLocaleString()}` : ""} />
              <Row2 label="Max Group Size" value={p.maxGroupSize} />
              <Row2 label="Departure City" value={p.departureCity} />
              <Row2 label="Transport" value={p.transportMode} />
              <Row2 label="Hotel" value={p.hotelCategory} />
              <Row2 label="Available" value={`${fmtDate(p.startDate)} → ${fmtDate(p.endDate)}`} />
            </Col>
          </Row>

          <hr />
          <h6>Description</h6>
          <p style={{ whiteSpace: "pre-line" }}>{p.description}</p>

          <Row>
            <Col md={6}>
              <h6>Inclusions</h6>
              <ul>{(p.inclusions || []).map((x, i) => <li key={i}>{x}</li>)}</ul>
            </Col>
            <Col md={6}>
              <h6>Exclusions</h6>
              <ul>{(p.exclusions || []).map((x, i) => <li key={i}>{x}</li>)}</ul>
            </Col>
          </Row>

          {p.itinerary && (
            <>
              <h6>Itinerary</h6>
              <p style={{ whiteSpace: "pre-line" }}>{p.itinerary}</p>
            </>
          )}
        </Card.Body>
      </Card>
    </>
  );
}