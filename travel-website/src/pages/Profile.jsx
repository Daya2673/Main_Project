import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../AuthContext";
import { money } from "../utils";

const HIDE = ["_id", "__v", "user", "updatedAt"];
const isDate = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}T/.test(v);
const show = (v) =>
  v == null || v === "" ? "-" : isDate(v) ? new Date(v).toLocaleDateString() : typeof v === "object" ? JSON.stringify(v) : String(v);
const label = (k) =>
  k === "createdAt" ? "Booked On" : k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    api
      .get("/auth/profile")
      .then((res) => setData(res.data))
      .catch((err) => {
        if (err.response?.status === 401) {
          logout();
          navigate("/login");
        } else {
          setError(err.response?.data?.message || "Profile load ചെയ്യാൻ പറ്റിയില്ല");
        }
      });
  }, []);

  if (error) return <div className="profile-page"><div className="auth-error">{error}</div></div>;
  if (!data) return <div className="profile-page"><p>Loading...</p></div>;

  const { user: u, taxi, packages } = data;
  const taxiCols = taxi.length ? Object.keys(taxi[0]).filter((k) => !HIDE.includes(k)) : [];

  return (
    <div className="profile-page">
      <div className="profile-box">
        <h2>My Profile</h2>
        <p><b>Full Name:</b> {u.fullName}</p>
        <p><b>Mobile:</b> {u.mobile}</p>
        <p><b>Email:</b> {u.email}</p>
      </div>

      <div className="profile-box">
        <h3>Previous Taxi Bookings</h3>
        {taxi.length === 0 ? (
          <p className="muted">Taxi bookings ഒന്നുമില്ല</p>
        ) : (
          <div className="table-wrap">
            <table className="profile-table">
              <thead>
                <tr><th>#</th>{taxiCols.map((c) => <th key={c}>{label(c)}</th>)}</tr>
              </thead>
              <tbody>
                {taxi.map((b, i) => (
                  <tr key={b._id}>
                    <td>{i + 1}</td>
                    {taxiCols.map((c) => <td key={c}>{show(b[c])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="profile-box">
        <h3>Previous Tourist Package Bookings</h3>
        {packages.length === 0 ? (
          <p className="muted">Package bookings ഒന്നുമില്ല</p>
        ) : (
          <div className="table-wrap">
            <table className="profile-table">
              <thead>
                <tr>
                  <th>#</th><th>Package</th><th>Destination</th><th>Travel Date</th>
                  <th>Persons</th><th>Total</th><th>Status</th><th>Booked On</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((b, i) => (
                  <tr key={b._id}>
                    <td>{i + 1}</td>
                    <td>{b.packageTitle}</td>
                    <td>{b.destination || "-"}</td>
                    <td>{show(b.travelDate)}</td>
                    <td>{b.persons}</td>
                    <td>{money(b.totalPrice)}</td>
                    <td>{b.status}</td>
                    <td>{show(b.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}