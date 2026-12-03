import { useEffect, useState } from "react";
import { Badge, Button, Card, Form, Spinner, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../api";

export const statuses = ["Pending", "Confirmed", "Completed", "Cancelled"];
export const statusColor = { Pending: "warning", Confirmed: "primary", Completed: "success", Cancelled: "danger" };
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString() : "-");

export default function TaxiBookings() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await api.get("/taxi-bookings");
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

  const changeStatus = async (id, status) => {
    await api.put(`/taxi-bookings/${id}`, { status });
    setItems(items.map((b) => (b._id === id ? { ...b, status } : b)));
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this booking?")) return;
    await api.delete(`/taxi-bookings/${id}`);
    load();
  };

  const shown = filter === "All" ? items : items.filter((b) => b.status === filter);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Taxi Bookings</h3>
        <Form.Select style={{ width: 200 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </Form.Select>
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
                  <th>Ref</th>
                  <th>Customer</th>
                  <th>Trip</th>
                  <th>Pickup → Drop</th>
                  <th>Pickup Date &amp; Time</th>
                  <th>Vehicle</th>
                  <th>Pax</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shown.length === 0 && (
                  <tr><td colSpan="10" className="text-center text-muted p-4">Bookings ഒന്നുമില്ല</td></tr>
                )}
                {shown.map((b, i) => (
                  <tr key={b._id}>
                    <td>{i + 1}</td>
                    <td><code>{b._id.slice(-6).toUpperCase()}</code></td>
                    <td>{b.fullName}<br /><small className="text-muted">{b.phone}</small></td>
                    <td>{b.tripType}</td>
                    <td>{b.pickupLocation} → {b.dropLocation}</td>
                    <td>{fmtDate(b.pickupDate)}<br /><small className="text-muted">{b.pickupTime}</small></td>
                    <td>{b.vehicleType}</td>
                    <td>{b.passengers}</td>
                    <td>
                      <Form.Select
                        size="sm"
                        value={b.status}
                        onChange={(e) => changeStatus(b._id, e.target.value)}
                        style={{ minWidth: 130 }}
                      >
                        {statuses.map((s) => <option key={s}>{s}</option>)}
                      </Form.Select>
                    </td>
                    <td className="text-center text-nowrap">
                      <Button size="sm" variant="outline-info" className="me-1" title="View" onClick={() => navigate(`/taxi-bookings/view/${b._id}`)}>👁</Button>
                      <Button size="sm" variant="outline-danger" title="Delete" onClick={() => remove(b._id)}>🗑</Button>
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