import { useEffect, useState } from "react";
import { Badge, Button, Card, Spinner, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function TouristPlaces() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await api.get("/tourist-places");
      setPlaces(res.data);
    } catch {
      setError("Backend connect ചെയ്യാൻ പറ്റുന്നില്ല. Server run ആകുന്നുണ്ടോ?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this place?")) return;
    await api.delete(`/tourist-places/${id}`);
    load();
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Tourist Places</h3>
        <Button variant="warning" className="text-white" onClick={() => navigate("/tourist-places/new")}>
          + Add New Tourist Place
        </Button>
      </div>

      <Card className="shadow-sm">
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center p-5"><Spinner /></div>
          ) : error ? (
            <div className="p-4 text-danger">{error}</div>
          ) : (
            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Ticket</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {places.length === 0 && (
                  <tr><td colSpan="9" className="text-center text-muted p-4">ഇതുവരെ places ഒന്നുമില്ല</td></tr>
                )}
                {places.map((p, i) => (
                  <tr key={p._id}>
                    <td>{i + 1}</td>
                    <td>{p.imageUrl ? <img className="thumb" src={p.imageUrl} alt={p.name} /> : <div className="thumb" />}</td>
                    <td>
                      {p.name} {p.isFeatured && <Badge bg="warning">Featured</Badge>}
                    </td>
                    <td>{p.category}</td>
                    <td>{[p.city, p.state, p.country].filter(Boolean).join(", ")}</td>
                    <td>{p.ticketPrice > 0 ? `₹${p.ticketPrice}` : "Free"}</td>
                    <td>⭐ {p.rating}</td>
                    <td><Badge bg={p.isActive ? "success" : "secondary"}>{p.isActive ? "Active" : "Inactive"}</Badge></td>
                    <td className="text-end">
                      <Button size="sm" variant="outline-primary" className="me-2" onClick={() => navigate(`/tourist-places/edit/${p._id}`)}>Edit</Button>
                      <Button size="sm" variant="outline-danger" onClick={() => remove(p._id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </>
  );
}