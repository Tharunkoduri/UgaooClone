import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartItems } from "./cart-items";
import { AnnouncementBar } from "./announcement-bar";
import Navbar from "./Navbar";

export function Header({ setShowCart, cartCount }) {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  let navigate = useNavigate();

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users"));
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      const userDetails = JSON.parse(loggedInUser);
      setUser(userDetails);
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setShowDropdown(false);
    navigate("/login");
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <div>
      <AnnouncementBar />
      <header className=" d-flex justify-content-between align-items-center p-3">

        <Link to="/">
          <div>
            <img src="../public/logo.avif" height={'50'} />
          </div>
        </Link>
        <div className="position-relative rounded-pill overflow-hidden border" style={{ width: "800px" }}>
          <span className="position-absolute text-muted bi bi-search"
            style={{
              top: "50%",
              left: "15px",
              transform: "translateY(-50%)"
            }}>
          </span>
          <input type="text" placeholder="Search Products" className="form-control border-1 border-dark ps-5 py-1 rounded-pill" />
        </div>

        <div className="d-flex align-items-center gap-3">
          <a href="https://wa.me/1234567890" target="_blank" className="text-success text-decoration-none">
            <span className="bi bi-whatsapp fs-4"></span>
          </a>

          <div className="position-relative">
            {user ? (
              <>
                <button
                  className="btn btn-link p-0 text-dark text-decoration-none"
                  onClick={toggleDropdown}>
                  <span className="bi bi-person fs-4"></span>
                </button>

                {showDropdown && (
                  <div className="position-absolute bg-light border rounded shadow-sm p-3 mt-2" style={{ right: 0, minWidth: "250px", zIndex: 1000 }}>
                    <div className="mb-2">
                      <strong>First Name:</strong> {user.firstName}
                    </div>
                    <div className="mb-2">
                      <strong>Last Name:</strong> {user.lastName}
                    </div>
                    <div className="mb-3">
                      <strong>Email:</strong> {user.email}
                    </div>
                    <button
                      className="btn btn-danger btn-sm w-100"
                      onClick={handleSignOut}> Sign Out </button>
                  </div>
                )}
              </>
            ) : (
              <Link to='/login' className="text-dark text-decoration-none">
                <span className="bi bi-person fs-4"></span>
              </Link>
            )}
          </div>

          <button className="btn bi bi-handbag position-relative fs-4 p-0" onClick={() => setShowCart(true)}>
            <span className="position-absolute top-0 start-100 translate-middle badge bg-danger rounded-pill px-2 py-1">
              {cartCount}
            </span>
          </button>
        </div>
      </header>
      <Navbar />
    </div>
  )
}



