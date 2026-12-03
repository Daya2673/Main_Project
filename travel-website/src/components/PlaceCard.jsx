import { U, money } from "../utils";

export default function PlaceCard({ p }) {
  return (
    <div className="place-card">
      <div className="place-img" style={{ backgroundImage: `url(${p.imageUrl || U("photo-1507525428034-b723cf961d3e")})` }}>
        <span className="place-cat">{p.category}</span>
        {p.isFeatured && <span className="place-feat">★ Featured</span>}
      </div>
      <div className="place-body">
        <h3>{p.name}</h3>
        <small>📍 {[p.city, p.state, p.country].filter(Boolean).join(", ")}</small>
        <p>{p.shortDescription || (p.description || "").slice(0, 110)}</p>
        <div className="place-foot">
          <span>⭐ {p.rating}</span>
          <b>{p.ticketPrice > 0 ? money(p.ticketPrice) : "Free"}</b>
        </div>
      </div>
    </div>
  );
}