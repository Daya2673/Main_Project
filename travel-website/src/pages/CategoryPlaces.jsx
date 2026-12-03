import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API, PER_PAGE, slicePage } from "../utils";
import Title from "../components/Title";
import PlaceCard from "../components/PlaceCard";
import Pagination from "../components/Pagination";

export default function CategoryPlaces() {
  const { name } = useParams();
  const [places, setPlaces] = useState([]);
  const [status, setStatus] = useState("loading");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setStatus("loading");
    setPage(1);
    fetch(`${API}/tourist-places?category=${encodeURIComponent(name)}`)
      .then((r) => r.json())
      .then((data) => {
        setPlaces(data.filter((p) => p.isActive));
        setStatus("done");
      })
      .catch(() => setStatus("error"));
  }, [name]);

  const totalPages = Math.ceil(places.length / PER_PAGE);

  return (
    <section className="explore" id="category-places"><div className="wrap">
      <Link to="/#categories" className="back-link">← All Categories</Link>
      <Title>{name}</Title>

      {status === "loading" && <p className="explore-msg">Loading places...</p>}
      {status === "error" && <p className="explore-msg">Places load ചെയ്യാൻ പറ്റുന്നില്ല. Backend run ആകുന്നുണ്ടോ?</p>}
      {status === "done" && places.length === 0 && (
        <p className="explore-msg">ഈ category-യിൽ ഇതുവരെ places ഒന്നും ഇല്ല.</p>
      )}

      <div className="place-grid">
        {slicePage(places, page).map((p) => <PlaceCard key={p._id} p={p} />)}
      </div>

      <Pagination
        page={page}
        total={totalPages}
        onChange={(n) => {
          setPage(n);
          document.getElementById("category-places")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
    </div></section>
  );
}