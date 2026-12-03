import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../utils";
import Title from "../components/Title";

// Ningalude original file-ile image paths ivide itt kodukkuka
const CATEGORIES = [
  { name: "Beaches", slug: "beaches", img: "/images/beaches.jpg" },
  { name: "Hills", slug: "hills", img: "/images/hills.jpg" },
  { name: "Mountain", slug: "mountain", img: "/images/mountain.jpg" },
  { name: "Waterfalls", slug: "waterfalls", img: "/images/waterfalls.jpg" },
];

export default function Categories() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    fetch(`${API}/tourist-places/counts`)
      .then((r) => r.json())
      .then(setCounts)
      .catch(console.error);
  }, []);

  return (
    <section className="categories" id="categories">
      <div className="wrap">
        <Title>Explore Our Categories</Title>

        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to={`/category/${c.name}`}
              className="category-card"
              style={{ backgroundImage: `url(${c.img})` }}
            >
              <h3>{c.name}</h3>
              <span>{counts[c.slug] ?? 0} places →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}