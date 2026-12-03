import { useState, useEffect } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom"; // ✅ NEW (useNavigate)
import "./App.css";
import { API, HOST, U, money, slicePage, PER_PAGE } from "./utils";
import api from "./api"; // ✅ NEW
import { useAuth } from "./AuthContext"; // ✅ NEW
import Title from "./components/Title";
import Pagination from "./components/Pagination";
import PlaceCard from "./components/PlaceCard";
import TaxiBooking from "./pages/TaxiBooking";
import CategoryPlaces from "./pages/CategoryPlaces";
import ProfileMenu from "./components/ProfileMenu";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile"; // ✅ NEW

// ✅ NEW: category name ↔ place category match (Beaches = Beach, Hills = Hill Station ...)
const ALIASES = {
  beaches: ["beach", "beaches"],
  hills: ["hill station", "hills", "hill"],
  mountain: ["adventure", "mountain", "mountains"],
  waterfalls: ["waterfall", "waterfalls"],
};

const sameCategory = (placeCat, catName) => {
  const a = (placeCat || "").toLowerCase().trim();
  const b = (catName || "").toLowerCase().trim();
  return a === b || (ALIASES[b] || []).includes(a);
};

const slides = [
  { text: "Life is either a great adventure or nothing", img: U("photo-1530866495561-507c9faab2ed", 1600), icon: "🏄" },
  { text: "This is campfire that mocks the sun shine", img: U("photo-1475483768296-6163e08872a1", 1600), icon: "GO 🔥" },
  { text: "Sail away to a place where worries fade", img: U("photo-1500375592092-40eb2168fd21", 1600), icon: "☸" },
];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/#aboutus" },
  { label: "Destination", to: "/#destination" },
  { label: "Categories", to: "/#categories" },
  { label: "Packages", to: "/#packages" },
  { label: "Taxi Booking", to: "/taxi-booking" },
  { label: "Blog", to: "/#blog" },
  { label: "Contact Us", to: "/#contactus" },
];

const places = [
  { cat: "Beaches, Surfing", name: "Bondi Beach", img: U("photo-1523428096881-5bd79d043006") },
  { cat: "Celebration", name: "The Rock", img: U("photo-1506929562872-bb421503ef21") },
  { cat: "Celebration", name: "Darling Harbour", img: U("photo-1506973035872-a4ec16b8e8d9") },
  { cat: "Large Zoo", name: "Taronga Zoo", img: U("photo-1529108190281-9a4f620bc2d8") },
];

const pins = [
  { left: "6%", top: 20 }, { left: "12%", top: 200 }, { left: "42%", top: 150 },
  { left: "70%", top: 120 }, { left: "84%", top: 230 }, { left: "30%", top: 290 },
];

const testimonials = [
  { img: U("photo-1500648767791-00dcc994a43e", 400), name: "Chris Evans, Paris" },
  { img: U("photo-1506794778202-cad84cf45f1d", 400), name: "Chris Evans, Paris" },
];

const posts = [
  { date: "May 10, 2016", title: "That his group would somehow form a family great", text: "The powerless in a world of criminals who operate above the law. Believe it or not I'm walking on air.", img: U("photo-1500375592092-40eb2168fd21"), imgFirst: true },
  { date: "May 10, 2016", title: "The ship set ground on shore of this uncharted", text: "Could you be mine. No phone no lights no motor car not a single luxury. Like Robin son Crusoe it's primitive as can be.", img: U("photo-1523906834658-6e24ef2386f9"), imgFirst: false },
  { date: "May 09, 2016", title: "The first mate and his skipper too will do their very", text: "The movie star the professor and the rest, here on Gilligan's Isle.", img: U("photo-1539635278303-d4002c07eae3"), imgFirst: true },
];

const partners = ["H×H", "Retrobrand", "American", "Hosoren", "Design", "Hosoren"];
const hours = [["Monday", "9:00AM To 6:00PM"], ["Tuesday", "9:00AM To 6:00PM"], ["Wednesday", "9:00AM To 6:00PM"], ["Thursday", "9:00AM To 6:00PM"], ["Friday", "9:00AM To 6:00PM"], ["Saturday", "9:00AM To 2:00PM"]];
const links = ["About Us", "Our Packages", "Popular Destination", "Top Destination", "Latest News", "Our Gallery", "Contact Us"];
const footImgs = ["photo-1527004013197-933c4bb611b3", "photo-1572252009286-268acec5ca0a", "photo-1467269204594-9661b134dd2b", "photo-1483729558449-99ef09a8c325"];

function Social({ flush }) {
  return (
    <div className={"social" + (flush ? " flush" : "")}>
      {["f", "t", "G+", "in"].map((s) => <a href="#" key={s}>{s}</a>)}
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate(); // ✅ NEW
  const { user } = useAuth(); // ✅ NEW

  const [cur, setCur] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", place: "Australia", transport: "By Train", checkIn: "", checkOut: "", rooms: "1", adults: "02 Adults", childs: "01 Childs" });
  const [newsEmail, setNewsEmail] = useState("");

  const [categories, setCategories] = useState([]);
  const [catStatus, setCatStatus] = useState("loading");

  const [dbPlaces, setDbPlaces] = useState([]);
  const [placesStatus, setPlacesStatus] = useState("loading");
  const [placePage, setPlacePage] = useState(1);

  const [dbPackages, setDbPackages] = useState([]);
  const [packagesStatus, setPackagesStatus] = useState("loading");
  const [packagePage, setPackagePage] = useState(1);

  // route / hash മാറുമ്പോൾ scroll
  useEffect(() => {
    if (location.hash) {
      setTimeout(
        () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" }),
        100
      );
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useEffect(() => {
    const t = setInterval(() => setCur((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    fetch(`${API}/categories`)
      .then((r) => r.json())
      .then((data) => {
        setCategories(data);
        setCatStatus("done");
      })
      .catch(() => setCatStatus("error"));

    fetch(`${API}/tourist-places`)
      .then((r) => r.json())
      .then((data) => {
        setDbPlaces(data.filter((p) => p.isActive));
        setPlacesStatus("done");
      })
      .catch(() => setPlacesStatus("error"));

    fetch(`${API}/tourist-packages`)
      .then((r) => r.json())
      .then((data) => {
        setDbPackages(data.filter((p) => p.isActive));
        setPackagesStatus("done");
      })
      .catch(() => setPackagesStatus("error"));
  }, []);

  const goPage = (setter, sectionId) => (n) => {
    setter(n);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const placePages = Math.ceil(dbPlaces.length / PER_PAGE);
  const packagePages = Math.ceil(dbPackages.length / PER_PAGE);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submitBooking = (e) => { e.preventDefault(); console.log(form); alert("Thanks " + form.name + "! Your booking request was sent."); };
  const submitNews = (e) => { e.preventDefault(); alert("Subscribed: " + newsEmail); setNewsEmail(""); };

  // ✅ NEW: Tourist package booking (login നിർബന്ധം)
  const bookPackage = async (p) => {
    if (!user) {
      alert("Package book ചെയ്യാൻ ആദ്യം login ചെയ്യുക");
      navigate("/login");
      return;
    }
    const travelDate = window.prompt("Travel date (YYYY-MM-DD):");
    if (!travelDate) return;
    const persons = window.prompt("എത്ര പേർ?", "1");
    if (!persons) return;
    try {
      await api.post("/package-bookings", { packageId: p._id, travelDate, persons });
      alert("Booking successful! Profile-ൽ കാണാം.");
      navigate("/profile");
    } catch (err) {
      alert(err.response?.data?.message || "Booking പരാജയപ്പെട്ടു");
    }
  };

  const home = (
    <>
      <div className="hero" id="home">
        <div className="hero-left">
          <h1>{slides[cur].text}</h1>
          <a className="btn" href="#explore">Explore our places</a>
          <h4>Visits always give pleasure if not the arrival</h4>
          <p>These days are all share them with me oh baby. Here's the story of a lovely lady.</p>
        </div>
        <div className="hero-right" style={{ backgroundImage: `url(${slides[cur].img})` }}>
          <div className="tabs">
            {slides.map((s, i) => (
              <span key={i} className={i === cur ? "on" : ""} onClick={() => setCur(i)}>{s.icon}</span>
            ))}
          </div>
        </div>
      </div>

      <section id="destination"><div className="wrap">
        <Title>Popular Destination</Title>
        <div className="grid">
          <div className="card big" style={{ backgroundImage: `url(${U("photo-1514395462725-fb4566210144", 1000)})` }}>
            <div className="price-box"><h3>Port Jackson<br /><small>Harbor</small></h3><b>$355</b></div>
          </div>
          {places.map((p) => (
            <div className="card" key={p.name} style={{ backgroundImage: `url(${p.img})` }}>
              <small>{p.cat}</small><h3>{p.name}</h3>
            </div>
          ))}
        </div>
      </div></section>

      {/* ---------- Explore Our Categories ---------- */}
      <section className="categories" id="categories"><div className="wrap">
        <Title>Explore Our Categories</Title>

        {catStatus === "loading" && <p className="explore-msg">Loading categories...</p>}
        {catStatus === "error" && <p className="explore-msg">Categories load ചെയ്യാൻ പറ്റുന്നില്ല. Backend run ആകുന്നുണ്ടോ?</p>}
        {catStatus === "done" && categories.length === 0 && <p className="explore-msg">ഇതുവരെ categories ഒന്നും add ചെയ്തിട്ടില്ല.</p>}

        <div className="cat-grid">
          {categories.map((c) => {
            const count = dbPlaces.filter((p) => sameCategory(p.category, c.name)).length; // ✅ CHANGED
            return (
              <Link
                className="cat-card"
                key={c._id}
                to={`/category/${encodeURIComponent(c.name)}`}
                style={c.image ? { backgroundImage: `url(${HOST}${c.image})` } : undefined}
              >
                <div className="cat-info">
                  <h3>{c.name}</h3>
                  <span>{count} {count === 1 ? "place" : "places"} →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div></section>

      {/* ---------- Explore Our Tourist Places ---------- */}
      <section className="explore" id="explore"><div className="wrap">
        <Title>Explore Our Tourist Places</Title>

        {placesStatus === "loading" && <p className="explore-msg">Loading places...</p>}
        {placesStatus === "error" && <p className="explore-msg">Places load ചെയ്യാൻ പറ്റുന്നില്ല. Backend run ആകുന്നുണ്ടോ?</p>}
        {placesStatus === "done" && dbPlaces.length === 0 && <p className="explore-msg">ഇതുവരെ places ഒന്നും add ചെയ്തിട്ടില്ല.</p>}

        <div className="place-grid">
          {slicePage(dbPlaces, placePage).map((p) => <PlaceCard key={p._id} p={p} />)}
        </div>

        <Pagination page={placePage} total={placePages} onChange={goPage(setPlacePage, "explore")} />
      </div></section>

      {/* ---------- Popular Tourist Packages ---------- */}
      <section className="packages" id="packages"><div className="wrap">
        <Title>Popular Tourist Packages</Title>

        {packagesStatus === "loading" && <p className="explore-msg">Loading packages...</p>}
        {packagesStatus === "error" && <p className="explore-msg">Packages load ചെയ്യാൻ പറ്റുന്നില്ല. Backend run ആകുന്നുണ്ടോ?</p>}
        {packagesStatus === "done" && dbPackages.length === 0 && <p className="explore-msg">ഇതുവരെ packages ഒന്നും add ചെയ്തിട്ടില്ല.</p>}

        <div className="place-grid">
          {slicePage(dbPackages, packagePage).map((p) => (
            <div className="place-card" key={p._id}>
              <div className="place-img" style={{ backgroundImage: `url(${p.imageUrl || U("photo-1488646953014-85cb44e25828")})` }}>
                <span className="place-cat">{p.category}</span>
                {p.isFeatured && <span className="place-feat">★ Featured</span>}
              </div>
              <div className="place-body">
                <h3>{p.title}</h3>
                <small>📍 {p.destination}</small>
                <div className="pkg-meta">
                  <span>🕒 {p.durationDays}D / {p.durationNights}N</span>
                  {p.transportMode && <span>🚌 {p.transportMode}</span>}
                  {p.hotelCategory && <span>🏨 {p.hotelCategory}</span>}
                </div>
                <p>{(p.description || "").slice(0, 100)}{(p.description || "").length > 100 ? "..." : ""}</p>
                <div className="place-foot">
                  <div className="pkg-price">
                    {p.discountPrice ? (
                      <>
                        <s>{money(p.price)}</s>
                        <b>{money(p.discountPrice)}</b>
                      </>
                    ) : (
                      <b>{money(p.price)}</b>
                    )}
                    <small> / person</small>
                  </div>
                  {/* ✅ NEW: link-ന് പകരം button, click ചെയ്താൽ bookPackage */}
                  <button className="pkg-btn" onClick={() => bookPackage(p)}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Pagination page={packagePage} total={packagePages} onChange={goPage(setPackagePage, "packages")} />
      </div></section>

      <section className="dark">
        <div className="wrap"><Title light>Popular Destination</Title></div>
        <div className="pins">{pins.map((p, i) => <i key={i} style={{ left: p.left, top: p.top }} />)}</div>
        <div className="uae" style={{ backgroundImage: `url(${U("photo-1512453979798-5ea266f8880c", 1600)})` }}>
          <div className="box">
            <h2>United Arab Emirates</h2>
            <p>They'll have to make the best of things its an uphill climb. Makin' your way in the world today takes everything you've got. Takin' a break from all your worries sure would help a lot.</p>
            <b>$300.00</b>
            <a className="btn" href="#book">Book a tour</a>
          </div>
        </div>
      </section>

      <section className="book" id="book"><div className="wrap book-in">
        <div>
          <h2>Book your <span>happy tour</span></h2>
          <p>Took a whole lotta tryin' just to get up that hill. Doin' it our way. There's nothing we wont try heard the word impossible.</p>
          <form onSubmit={submitBooking}>
            <div><label>Name<em>*</em></label><input name="name" value={form.name} onChange={change} required /></div>
            <div><label>Email<em>*</em></label><input type="email" name="email" value={form.email} onChange={change} required /></div>
            <div><label>Where do you want to go?</label>
              <select name="place" value={form.place} onChange={change}><option>Australia</option><option>UAE</option><option>France</option></select></div>
            <div><label>Type of transport</label>
              <select name="transport" value={form.transport} onChange={change}><option>By Train</option><option>By Flight</option><option>By Bus</option></select></div>
            <div><label>Check in date</label><input type="date" name="checkIn" value={form.checkIn} onChange={change} /></div>
            <div><label>Check out date</label><input type="date" name="checkOut" value={form.checkOut} onChange={change} /></div>
            <div className="row3">
              <div><label>Rooms</label><select name="rooms" value={form.rooms} onChange={change}><option>1</option><option>2</option><option>3</option></select></div>
              <div><label>Adults</label><select name="adults" value={form.adults} onChange={change}><option>01 Adult</option><option>02 Adults</option><option>03 Adults</option></select></div>
              <div><label>Childs</label><select name="childs" value={form.childs} onChange={change}><option>00 Childs</option><option>01 Childs</option><option>02 Childs</option></select></div>
            </div>
            <div className="full"><button className="btn or" type="submit">Book Now</button></div>
          </form>
        </div>
        <div className="person"></div>
      </div></section>

      <section className="testi"><div className="wrap">
        <Title>What our clients says</Title>
        <div className="tgrid">
          {testimonials.map((t, i) => (
            <div className="t" key={i}>
              <div className="ph" style={{ backgroundImage: `url(${t.img})` }}></div>
              <div>There's nothing can hold me when I hold you. Feels so right it cant be wrong. Rockin' and rollin' all week long.<cite>- {t.name}</cite></div>
            </div>
          ))}
        </div>
        <div className="dots"><b></b><b></b><b></b></div>
      </div></section>

      <section id="blog"><div className="wrap"><div className="bgrid">
        {posts.map((p, i) => {
          const image = <div className="im" style={{ backgroundImage: `url(${p.img})` }}></div>;
          const text = (
            <div className="tx"><small>By Admin / {p.date}</small><h3>{p.title}</h3><hr /><p>{p.text}</p></div>
          );
          return <div className="post" key={i}>{p.imgFirst ? <>{image}{text}</> : <>{text}{image}</>}</div>;
        })}
      </div></div></section>

      <section className="partners" style={{ paddingTop: 0 }}><div className="wrap">
        <Title>Our Trusted Partners</Title>
        <div className="logos">{partners.map((p, i) => <div key={i}>{p}</div>)}</div>
      </div></section>

      <div className="cta"><h2>If you want to book a tour.</h2></div>
    </>
  );

  return (
    <>
      <div className="topbar"><div className="wrap">
        <span>Welcome to Tours &amp; Travels</span><Social />
      </div></div>

      <header><div className="wrap header-in">
        <a className="logo" href="/"><span className="globe"></span><span><b>GLOBAL</b><small>Tours &amp; Travels</small></span></a>
        <div className="info">
          <div><span>Global Tours, 09 Downtown,</span>Victoria, Australia</div>
          <div><span>Monday-Friday : 9:00 am to 7:00 pm</span>Sunday : Closed</div>
          <div><span>(+01) 123 456 7896</span>info@global.com</div>
        </div>
      </div></header>

      <nav><div className="wrap nav-in">
        <ul>{navLinks.map((l) => <li key={l.label}><Link to={l.to}>{l.label}</Link></li>)}</ul>
        <div className="search"><input placeholder="Search for Deals" /><span>🔍</span></div>
        <ProfileMenu />
      </div></nav>

      <Routes>
        <Route path="/taxi-booking" element={<TaxiBooking />} />
        <Route path="/category/:name" element={<CategoryPlaces />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} /> {/* ✅ NEW */}
        <Route path="*" element={home} />
      </Routes>

      <footer>
        <div className="wrap">
          <div className="fgrid">
            <div><h3>About our <span>Global</span></h3>
              <p>That this group would somehow form a family that's the way we all became the Brady Bunch. Doin' it our way.</p><Social flush /></div>
            <div><h3>Useful <span>Links</span></h3><ul>{links.map((l) => <li key={l}>{l}</li>)}</ul></div>
            <div><h3>Opening <span>Hours</span></h3>
              <ul>{hours.map(([d, t]) => <li className="h" key={d}><span>{d} -</span>{t}</li>)}</ul></div>
            <div><h3>Popular <span>Destination</span></h3>
              <div className="pd">{footImgs.map((f) => <i key={f} style={{ backgroundImage: `url(${U(f, 300)})` }} />)}</div></div>
          </div>
          <form className="news" onSubmit={submitNews}>
            <h3>Signup Newsletter</h3>
            <input type="email" placeholder="ENTER YOUR EMAIL ADDRESS" value={newsEmail} onChange={(e) => setNewsEmail(e.target.value)} required />
            <button className="btn">Sign up now</button>
          </form>
        </div>
        <div className="bottom"><div className="wrap copy">
          <span>© 2016 All Rights Reserved</span>
          <div>{["Home", "About", "Services", "Privacy Policy", "Terms & Condition"].map((l) => <a href="#" key={l}>{l}</a>)}</div>
        </div></div>
      </footer>
    </>
  );
}