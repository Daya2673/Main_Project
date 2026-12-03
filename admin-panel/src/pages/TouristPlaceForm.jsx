import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Form, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

const empty = {
  name: "", category: "", country: "", state: "", city: "", address: "",
  latitude: "", longitude: "", shortDescription: "", description: "",
  imageUrl: "", ticketPrice: 0, bestSeason: "", openingHours: "",
  rating: 0, isFeatured: false, isActive: true,
};


const seasons = ["Summer", "Monsoon", "Winter", "All Year"];

export default function TouristPlaceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
    const [cats, setCats] = useState([]);

  useEffect(() => {
    api.get("/categories").then((res) => setCats(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (id) {
      api.get(`/tourist-places/${id}`).then((res) => setForm({ ...empty, ...res.data }));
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
    try {
      if (id) await api.put(`/tourist-places/${id}`, form);
      else await api.post("/tourist-places", form);
      navigate("/tourist-places"); // save കഴിഞ്ഞ് table-ലേക്ക്
    } catch (err) {
      setError(err.response?.data?.message || "Save ചെയ്യാൻ പറ്റിയില്ല");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h3 className="mb-3">{id ? "Edit Tourist Place" : "Add New Tourist Place"}</h3>
      <Card className="shadow-sm">
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={submit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Label>Place Name *</Form.Label>
                <Form.Control name="name" value={form.name} onChange={change} required />
              </Col>
              <Col md={6}>
                <Form.Label>Category *</Form.Label>
                <Form.Select name="category" value={form.category} onChange={change} required>
                  <option value="">Select category</option>
                  {form.category && !cats.some((c) => c.name === form.category) && <option>{form.category}</option>}
{cats.map((c) => <option key={c._id}>{c.name}</option>)}
                </Form.Select>
              </Col>

              <Col md={4}>
                <Form.Label>Country *</Form.Label>
                <Form.Control name="country" value={form.country} onChange={change} required />
              </Col>
              <Col md={4}>
                <Form.Label>State</Form.Label>
                <Form.Control name="state" value={form.state} onChange={change} />
              </Col>
              <Col md={4}>
                <Form.Label>City</Form.Label>
                <Form.Control name="city" value={form.city} onChange={change} />
              </Col>

              <Col md={12}>
                <Form.Label>Address</Form.Label>
                <Form.Control name="address" value={form.address} onChange={change} />
              </Col>

              <Col md={6}>
                <Form.Label>Latitude</Form.Label>
                <Form.Control type="number" step="any" name="latitude" value={form.latitude} onChange={change} />
              </Col>
              <Col md={6}>
                <Form.Label>Longitude</Form.Label>
                <Form.Control type="number" step="any" name="longitude" value={form.longitude} onChange={change} />
              </Col>

              <Col md={12}>
                <Form.Label>Short Description (max 200)</Form.Label>
                <Form.Control name="shortDescription" maxLength={200} value={form.shortDescription} onChange={change} />
              </Col>
              <Col md={12}>
                <Form.Label>Full Description</Form.Label>
                <Form.Control as="textarea" rows={4} name="description" value={form.description} onChange={change} />
              </Col>

              <Col md={12}>
                <Form.Label>Image URL</Form.Label>
                <Form.Control name="imageUrl" placeholder="https://..." value={form.imageUrl} onChange={change} />
              </Col>

              <Col md={3}>
                <Form.Label>Ticket Price (₹)</Form.Label>
                <Form.Control type="number" min="0" name="ticketPrice" value={form.ticketPrice} onChange={change} />
              </Col>
              <Col md={3}>
                <Form.Label>Best Season</Form.Label>
                <Form.Select name="bestSeason" value={form.bestSeason} onChange={change}>
                  <option value="">Select</option>
                  {seasons.map((s) => <option key={s}>{s}</option>)}
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Label>Opening Hours</Form.Label>
                <Form.Control name="openingHours" placeholder="9:00 AM - 6:00 PM" value={form.openingHours} onChange={change} />
              </Col>
              <Col md={3}>
                <Form.Label>Rating (0-5)</Form.Label>
                <Form.Control type="number" min="0" max="5" step="0.1" name="rating" value={form.rating} onChange={change} />
              </Col>

              <Col md={6}>
                <Form.Check type="switch" label="Featured place" name="isFeatured" checked={form.isFeatured} onChange={change} />
              </Col>
              <Col md={6}>
                <Form.Check type="switch" label="Active" name="isActive" checked={form.isActive} onChange={change} />
              </Col>
            </Row>

            <div className="mt-4 d-flex gap-2">
              <Button type="submit" variant="warning" className="text-white" disabled={saving}>
                {saving ? "Saving..." : id ? "Update" : "Submit"}
              </Button>
              <Button variant="outline-secondary" onClick={() => navigate("/tourist-places")}>Cancel</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </>
  );
}