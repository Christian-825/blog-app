import { NavLink, Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/home");
  };

  return (
    <nav className="navbar navbar-expand-lg text-dark bg-transparent my-3">
      <div className="container">
        {/* Brand */}
        <Link
          to="/posts"
          className="navbar-brand text-light bg-dark fw-bold"
        >
          SHUTTER STORIES
        </Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Menu */}
        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/home"
                className="nav-link text-dark"
                onClick={() => setMenuOpen(false)}
              >
                Gallery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/posts"
                className="nav-link text-dark"
                onClick={() => setMenuOpen(false)}
              >
                All Posts
              </NavLink>
            </li>

            <div className="d-flex align-items-center">
              {user ? (
                <>
                  <span className="me-3">Hello, {user.username}</span>
                  {user.isAdmin && (
                    <Link
                      to="/dashboard"
                      className="nav-link me-3"
                      onClick={() => setMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                  )}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="nav-link me-3"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    Register
                  </NavLink>
                </>
              )}

              
            </div>
          </ul>


        </div>
      </div>
    </nav>
  );
};

export default Navbar;
