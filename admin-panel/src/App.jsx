import { NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Categories from "./pages/Categories";
import TouristPlaces from "./pages/TouristPlaces";
import TouristPlaceForm from "./pages/TouristPlaceForm";
import TouristPackages from "./pages/TouristPackages";
import TouristPackageForm from "./pages/TouristPackageForm";
import TouristPackageView from "./pages/TouristPackageView";
import TaxiBookings from "./pages/TaxiBookings";
import TaxiBookingView from "./pages/TaxiBookingView";

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">🌍 Global Admin</div>
        <nav className="nav flex-column">
          <NavLink to="/" end className="side-link">📊 Dashboard</NavLink>
          <NavLink to="/categories" className="side-link">🗂️ Categories</NavLink>
          <NavLink to="/tourist-places" className="side-link">📍 Tourist Places</NavLink>
          <NavLink to="/tourist-packages" className="side-link">🧳 Tourist Packages</NavLink>
          <NavLink to="/taxi-bookings" className="side-link">🚕 Taxi Bookings</NavLink>
        </nav>
      </aside>

      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/categories" element={<Categories />} />

          <Route path="/tourist-places" element={<TouristPlaces />} />
          <Route path="/tourist-places/new" element={<TouristPlaceForm />} />
          <Route path="/tourist-places/edit/:id" element={<TouristPlaceForm />} />

          <Route path="/tourist-packages" element={<TouristPackages />} />
          <Route path="/tourist-packages/new" element={<TouristPackageForm />} />
          <Route path="/tourist-packages/edit/:id" element={<TouristPackageForm />} />
          <Route path="/tourist-packages/view/:id" element={<TouristPackageView />} />

          <Route path="/taxi-bookings" element={<TaxiBookings />} />
          <Route path="/taxi-bookings/view/:id" element={<TaxiBookingView />} />
        </Routes>
      </main>
    </div>
  );
}