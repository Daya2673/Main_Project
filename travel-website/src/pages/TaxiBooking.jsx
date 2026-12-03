import { useEffect, useState } from "react"; // ✅ useEffect
import { useAuth } from "../AuthContext"; // ✅

const API = "https://main-project-5z5w.onrender.com/api";

const tripTypes = ["One Way", "Round Trip", "Airport Transfer", "Local Rental"];
const vehicles = [
  "Hatchback (4 seats)",
  "Sedan (4 seats)",
  "SUV (6-7 seats)",
  "Tempo Traveller (12 seats)",
  "Luxury Car",
];

const empty = {
  fullName: "", phone: "", email: "", tripType: "One Way",
  pickupLocation: "", dropLocation: "", pickupDate: "", pickupTime: "",
  returnDate: "", vehicleType: "", passengers: 1, luggage: 0, specialRequest: "",
};

export default function TaxiBooking() {
  const { user } = useAuth(); // ✅
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // {ok: bool, text: string}

  const today = new Date().toISOString().slice(0, 10);
  const isRound = form.tripType === "Round Trip";

  // ✅ login ചെയ്ത user-ന്റെ details തനിയെ നിറയ്ക്കും
  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        fullName: f.fullName || user.fullName || "",
        phone: f.phone || user.mobile || "",
        email: f.email || user.email || "",
      }));
    }
  }, [user]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setResult(null);
    try {
      const payload = { ...form };
      if (!isRound) delete payload.returnDate;

      // ✅ token കൂടി അയക്കുന്നു, അങ്ങനെയാണ് booking user-ന്റെ പേരിൽ save ആകുന്നത്
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/taxi-bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed");
      setResult({
        ok: true,
        text: `Thank you ${form.fullName}! Your taxi booking is received (Ref: ${data._id.slice(-6).toUpperCase()}). We will contact you on ${form.phone} shortly.`,
      });

      // ✅ reset ചെയ്യുമ്പോൾ login user-ന്റെ details നിലനിർത്തും
      setForm(
        user
          ? { ...empty, fullName: user.fullName || "", phone: user.mobile || "", email: user.email || "" }
          : empty
      );
    } catch (err) {
      setResult({ ok: false, text: err.message || "Server connect ചെയ്യാൻ പറ്റുന്നില്ല." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="taxi-page"><div className="wrap">
      <div className="title">
        <h2>Taxi Booking</h2>
        <p>Comfortable rides, trusted drivers, fair prices</p>
        <i></i>
      </div>

      <div className="taxi-layout">
        <form className="taxi-form" onSubmit={submit}>
          <div><label>Full Name<em>*</em></label>
            <input name="fullName" value={form.fullName} onChange={change} required /></div>
          <div><label>Phone<em>*</em></label>
            <input type="tel" name="phone" pattern="[0-9+\s\-]{8,15}" title="Valid phone number" value={form.phone} onChange={change} required /></div>

          <div><label>Email</label>
            <input type="email" name="email" value={form.email} onChange={change} /></div>
          <div><label>Trip Type<em>*</em></label>
            <select name="tripType" value={form.tripType} onChange={change} required>
              {tripTypes.map((t) => <option key={t}>{t}</option>)}
            </select></div>

          <div><label>Pickup Location<em>*</em></label>
            <input name="pickupLocation" value={form.pickupLocation} onChange={change} required /></div>
          <div><label>Drop Location<em>*</em></label>
            <input name="dropLocation" value={form.dropLocation} onChange={change} required /></div>

          <div><label>Pickup Date<em>*</em></label>
            <input type="date" name="pickupDate" min={today} value={form.pickupDate} onChange={change} required /></div>
          <div><label>Pickup Time<em>*</em></label>
            <input type="time" name="pickupTime" value={form.pickupTime} onChange={change} required /></div>

          {isRound && (
            <div className="full"><label>Return Date<em>*</em></label>
              <input type="date" name="returnDate" min={form.pickupDate || today} value={form.returnDate} onChange={change} required /></div>
          )}

          <div><label>Vehicle Type<em>*</em></label>
            <select name="vehicleType" value={form.vehicleType} onChange={change} required>
              <option value="">Select vehicle</option>
              {vehicles.map((v) => <option key={v}>{v}</option>)}
            </select></div>
          <div className="mini">
            <div><label>Passengers<em>*</em></label>
              <input type="number" min="1" max="30" name="passengers" value={form.passengers} onChange={change} required /></div>
            <div><label>Luggage</label>
              <input type="number" min="0" max="30" name="luggage" value={form.luggage} onChange={change} /></div>
          </div>

          <div className="full"><label>Special Request</label>
            <textarea name="specialRequest" rows="4" placeholder="Child seat, extra stop, flight number..." value={form.specialRequest} onChange={change} /></div>

          {result && (
            <div className={"full taxi-msg " + (result.ok ? "ok" : "err")}>{result.text}</div>
          )}

          <div className="full">
            <button className="btn or" type="submit" disabled={sending}>
              {sending ? "Submitting..." : "Book Taxi"}
            </button>
          </div>
        </form>

        <aside className="taxi-side">
          <h3>Why book with us?</h3>
          <ul>
            <li>🚕 Clean &amp; well maintained cars</li>
            <li>👨‍✈️ Experienced, verified drivers</li>
            <li>💰 Transparent pricing</li>
            <li>🕒 24/7 customer support</li>
            <li>✈️ Airport pickup &amp; drop</li>
          </ul>
          <div className="taxi-call">
            Need help? Call<br /><b>(+01) 123 456 7896</b>
          </div>
        </aside>
      </div>
    </div></section>
  );
}