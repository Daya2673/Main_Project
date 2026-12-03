import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function ProfileMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const navigate = useNavigate();

  // പുറത്ത് click ചെയ്താൽ dropdown close
  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  return (
    <div className="profile-menu" ref={ref}>
      <button className="profile-btn" onClick={() => setOpen(!open)} aria-label="Profile">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
        </svg>
      </button>

      {open && (
        <div className="profile-dropdown">
          {user ? (
            <>
              <div className="pd-name">👤 {user.fullName}</div>
              <Link className="pd-item" to="/profile" onClick={() => setOpen(false)}>My Profile</Link>
              <button className="pd-item" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="pd-item" to="/register" onClick={() => setOpen(false)}>Register</Link>
              <Link className="pd-item" to="/login" onClick={() => setOpen(false)}>Login</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}