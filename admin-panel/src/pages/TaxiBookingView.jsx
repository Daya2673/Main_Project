import { useEffect, useState } from "react";
import { Alert, Badge, Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import { fmtDate, statusColor, statuses } from "./TaxiBookings";

export default function TaxiBookingView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [b, setB] = useState(null);
  const [status, setStatus] = useState("Pending");
  const [fare, setFare] = useState("");
  const [adminNote, setAdminNote] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get(`/taxi-bookings/${id}`).then((res) => {
      setB(res.data);
      setStatus(res.data.status);
      setFare(res.data.fare ?? "");
      setAdminNote(res.data.adminNote || "");
    });
  }, [id]);

  const save = async () => {
    const res = await api.put(`/taxi-bookings/${id}`, { status, fare, adminNote });
    setB(res.data);
    setMsg("Updated successfully");
  };

  if (!b) return <div className="text-center p-5"><Spinner /></div>;

  const Line = ({ label, value }) => (
    <div className="d-flex border-bottom py-2">
      <div className="text-muted" style={{ width: 170 }}>{label}</div>
      <div className="fw-medium">{value || "-"}</div>
    </div>
  );

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">
          Booking <code>{b._id.slice(-6).toUpperCase()}</code>{" "}
          <Badge bg={statusColor[b.status]}>{b.status}</Badge>
        </h3>
        <Button variant="outline-secondary" onClick={() => navigate("/taxi-bookings")}>← Back</Button>
      </div>

      <Row className="g-3">
        <Col md={7}>
          <Card className="shadow-sm">
            <Card.Body>
              <Line label="Customer" value={b.fullName} />
              <Line label="Phone" value={b.phone} />
              <Line label="Email" value={b.email} />
              <Line label="Trip Type" value={b.tripType} />
              <Line label="Pickup Location" value={b.pickupLocation} />
              <Line label="Drop Location" value={b.dropLocation} />
              <Line label="Pickup" value={`${fmtDate(b.pickupDate)} at ${b.pickupTime}`} />
              <Line label="Return Date" value={b.returnDate ? fmtDate(b.returnDate) : ""} />
              <Line label="Vehicle" value={b.vehicleType} />
              <Line label="Passengers" value={b.passengers} />
              <Line label="Luggage" value={b.luggage} />
              <Line label="Special Request" value={b.specialRequest} />
              <Line label="Booked On" value={new Date(b.createdAt).toLocaleString()} />
            </Card.Body>
          </Card>
        </Col>

        <Col md={5}>
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Admin Update</h5>
              {msg && <Alert variant="success" onClose={() => setMsg("")} dismissible>{msg}</Alert>}
              <Form.Label>Status</Form.Label>
              <Form.Select className="mb-3" value={status} onChange={(e) => setStatus(e.target.value)}>
                {statuses.map((s) => <option key={s}>{s}</option>)}
              </Form.Select>
              <Form.Label>Fare (₹)</Form.Label>
              <Form.Control className="mb-3" type="number" min="0" value={fare} onChange={(e) => setFare(e.target.value)} />
              <Form.Label>Admin Note</Form.Label>
              <Form.Control className="mb-3" as="textarea" rows={3} value={adminNote} onChange={(e) => setAdminNote(e.target.value)} />
              <Button variant="warning" className="text-white" onClick={save}>Update</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}