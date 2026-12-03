import { useEffect, useState } from "react";
import { Badge, Button, Card, Spinner, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function TouristPackages() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await api.get("/tourist-packages");
      setItems(res.data);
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
    if (!window.confirm("Delete this package?")) return;
    await api.delete(`/tourist-packages/${id}`);
    load();
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Tourist Packages</h3>
        <Button variant="warning" className="text-white" onClick={() => navigate("/tourist-packages/new")}>
          + Add New Tourist Package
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
                  <th>Package</th>
                  <th>Destination</th>
                  <th>Category</th>
                  <th>Duration</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 && (
                  <tr><td colSpan="9" className="text-center text-muted p-4">ഇതുവരെ packages ഒന്നുമില്ല</td></tr>
                )}
                {items.map((p, i) => (
                  <tr key={p._id}>
                    <td>{i + 1}</td>
                    <td>{p.imageUrl ? <img className="thumb" src={p.imageUrl} alt={p.title} /> : <div className="thumb" />}</td>
                    <td>
                      {p.title} {p.isFeatured && <Badge bg="warning">Featured</Badge>}
                    </td>
                    <td>{p.destination}</td>
                    <td>{p.category}</td>
                    <td>{p.durationDays}D / {p.durationNights}N</td>
                    <td>
                      {p.discountPrice ? (
                        <>
                          <span className="text-decoration-line-through text-muted me-1">₹{p.price.toLocaleString()}</span>
                          <strong>₹{p.discountPrice.toLocaleString()}</strong>
                        </>
                      ) : (
                        <strong>₹{p.price.toLocaleString()}</strong>
                      )}
                    </td>
                    <td><Badge bg={p.isActive ? "success" : "secondary"}>{p.isActive ? "Active" : "Inactive"}</Badge></td>
                    <td className="text-center text-nowrap">
                      <Button size="sm" variant="outline-info" className="me-1" title="View" onClick={() => navigate(`/tourist-packages/view/${p._id}`)}>👁</Button>
                      <Button size="sm" variant="outline-primary" className="me-1" title="Edit" onClick={() => navigate(`/tourist-packages/edit/${p._id}`)}>✏️</Button>
                      <Button size="sm" variant="outline-danger" title="Delete" onClick={() => remove(p._id)}>🗑</Button>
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