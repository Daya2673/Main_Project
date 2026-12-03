import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Form, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

const empty = {
  title: "", destination: "", category: "", durationDays: "", durationNights: "",
  price: "", discountPrice: "", maxGroupSize: "", departureCity: "", transportMode: "",
  hotelCategory: "", startDate: "", endDate: "", inclusions: "", exclusions: "",
  itinerary: "", description: "", imageUrl: "", isFeatured: false, isActive: true,
};

const categories = ["Family", "Honeymoon", "Adventure", "Group Tour", "Pilgrimage", "Wildlife", "Luxury", "Budget"];
const transports = ["Flight", "Train", "Bus", "Car", "Cruise"];
const hotels = ["Budget", "3 Star", "4 Star", "5 Star", "Resort", "Homestay"];

const toLines = (text) => text.split("\n").map((s) => s.trim()).filter(Boolean);

export default function TouristPackageForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      api.get(`/tourist-packages/${id}`).then((res) => {
        const d = res.data;
        setForm({
          ...empty,
          ...d,
          startDate: d.startDate ? d.startDate.slice(0, 10) : "",
          endDate: d.endDate ? d.endDate.slice(0, 10) : "",
          inclusions: (d.inclusions || []).join("\n"),
          exclusions: (d.exclusions || []).join("\n"),
        });
      });
    }
  }, [id]);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = {
      ...form,
      inclusions: toLines(form.inclusions),
      exclusions: toLines(form.exclusions),
    };
    try {
      if (id) await api.put(`/tourist-packages/${id}`, payload);
      else await api.post("/tourist-packages", payload);
      navigate("/tourist-packages");
    } catch (err) {
      setError(err.response?.data?.message || "Save ചെയ്യാൻ പറ്റിയില്ല");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h3 className="mb-3">{id ? "Edit Tourist Package" : "Add New Tourist Package"}</h3>
      <Card className="shadow-sm">
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={submit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Label>Package Title *</Form.Label>
                <Form.Control name="title" value={form.title} onChange={change} required />
              </Col>
              <Col md={6}>
                <Form.Label>Destination *</Form.Label>
                <Form.Control name="destination" placeholder="Munnar, Kerala" value={form.destination} onChange={change} required />
              </Col>

              <Col md={4}>
                <Form.Label>Category *</Form.Label>
                <Form.Select name="category" value={form.category} onChange={change} required>
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </Form.Select>
              </Col>
              <Col md={4}>
                <Form.Label>Days *</Form.Label>
                <Form.Control type="number" min="1" name="durationDays" value={form.durationDays} onChange={change} required />
              </Col>
              <Col md={4}>
                <Form.Label>Nights *</Form.Label>
                <Form.Control type="number" min="0" name="durationNights" value={form.durationNights} onChange={change} required />
              </Col>

              <Col md={4}>
                <Form.Label>Price per person (₹) *</Form.Label>
                <Form.Control type="number" min="0" name="price" value={form.price} onChange={change} required />
              </Col>
              <Col md={4}>
                <Form.Label>Discount Price (₹)</Form.Label>
                <Form.Control type="number" min="0" name="discountPrice" value={form.discountPrice} onChange={change} />
              </Col>
              <Col md={4}>
                <Form.Label>Max Group Size</Form.Label>
                <Form.Control type="number" min="1" name="maxGroupSize" value={form.maxGroupSize} onChange={change} />
              </Col>

              <Col md={4}>
                <Form.Label>Departure City</Form.Label>
                <Form.Control name="departureCity" value={form.departureCity} onChange={change} />
              </Col>
              <Col md={4}>
                <Form.Label>Transport</Form.Label>
                <Form.Select name="transportMode" value={form.transportMode} onChange={change}>
                  <option value="">Select</option>
                  {transports.map((t) => <option key={t}>{t}</option>)}
                </Form.Select>
              </Col>
              <Col md={4}>
                <Form.Label>Hotel Category</Form.Label>
                <Form.Select name="hotelCategory" value={form.hotelCategory} onChange={change}>
                  <option value="">Select</option>
                  {hotels.map((h) => <option key={h}>{h}</option>)}
                </Form.Select>
              </Col>

              <Col md={6}>
                <Form.Label>Available From</Form.Label>
                <Form.Control type="date" name="startDate" value={form.startDate} onChange={change} />
              </Col>
              <Col md={6}>
                <Form.Label>Available Till</Form.Label>
                <Form.Control type="date" name="endDate" value={form.endDate} onChange={change} />
              </Col>

              <Col md={6}>
                <Form.Label>Inclusions (ഓരോ വരിയിലും ഒന്ന്)</Form.Label>
                <Form.Control as="textarea" rows={4} name="inclusions" placeholder={"Hotel stay\nBreakfast\nSightseeing"} value={form.inclusions} onChange={change} />
              </Col>
              <Col md={6}>
                <Form.Label>Exclusions (ഓരോ വരിയിലും ഒന്ന്)</Form.Label>
                <Form.Control as="textarea" rows={4} name="exclusions" placeholder={"Flight tickets\nPersonal expenses"} value={form.exclusions} onChange={change} />
              </Col>

              <Col md={12}>
                <Form.Label>Itinerary (Day-wise plan)</Form.Label>
                <Form.Control as="textarea" rows={5} name="itinerary" placeholder={"Day 1: Arrival...\nDay 2: ..."} value={form.itinerary} onChange={change} />
              </Col>
              <Col md={12}>
                <Form.Label>Description *</Form.Label>
                <Form.Control as="textarea" rows={4} name="description" value={form.description} onChange={change} required />
              </Col>
              <Col md={12}>
                <Form.Label>Image URL</Form.Label>
                <Form.Control name="imageUrl" placeholder="https://..." value={form.imageUrl} onChange={change} />
              </Col>

              <Col md={6}>
                <Form.Check type="switch" label="Featured package" name="isFeatured" checked={form.isFeatured} onChange={change} />
              </Col>
              <Col md={6}>
                <Form.Check type="switch" label="Active" name="isActive" checked={form.isActive} onChange={change} />
              </Col>
            </Row>

            <div className="mt-4 d-flex gap-2">
              <Button type="submit" variant="warning" className="text-white" disabled={saving}>
                {saving ? "Saving..." : id ? "Update" : "Submit"}
              </Button>
              <Button variant="outline-secondary" onClick={() => navigate("/tourist-packages")}>Cancel</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </>
  );
}