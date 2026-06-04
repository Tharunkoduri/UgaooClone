import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg position-relative">
      <div className="container">
        <ul className="navbar-nav mx-auto gap-4">
          <li className="nav-item dropdown-hover">
            <a href="/" className="nav-link fw-semibold"> PLANTS </a>
            <div className="mega-menu">
              <ul className="list-unstyled">
                <Link to="/xl-plants" className="text-decoration-none text-muted">
                  <li>XL Plants</li>
                </Link>

                <Link to="/indoor-plants" className="text-decoration-none text-muted">
                  <li>Indoor Plants</li>
                </Link>

                <Link to="/flowering-plants" className="text-decoration-none text-muted">
                  <li>Flowering Plants</li>
                </Link>

                <Link to="/low-maintenance-plants" className="text-decoration-none text-muted">
                  <li>Low Maintenance Plants</li>
                </Link>

                <Link to="/air-purifying-plants" className="text-decoration-none text-muted">
                  <li>Air Purifying Plants</li>
                </Link>

                <Link to="/low-light-plants" className="text-decoration-none text-muted">
                  <li>Low Light Plants</li>
                </Link>

                <Link to="/cacti-succulents" className="text-decoration-none text-muted">
                  <li>Cacti and Succulents</li>
                </Link>

                <Link to="/hanging-plants" className="text-decoration-none text-muted">
                  <li>Hanging Plants</li>
                </Link>

                <Link to="/medical-plants" className="text-decoration-none text-muted">
                  <li>Medical & Aromatic Plants</li>
                </Link>

                <Link to="/pet-friendly-plants" className="text-decoration-none text-muted">
                  <li>Pet-Friendly Plants</li>
                </Link>

                <Link className="text-decoration-none text-muted">
                 <li>Fruit Plants</li>
                </Link>

                <Link className="text-decoration-none text-muted">   
                <li>Bundles</li>
                </Link>

                <Link className="text-decoration-none text-muted">
                <li>New Arrivals</li>
                </Link>

                <Link className="text-decoration-none text-muted">
                <li>Shop by Location</li>
                </Link>

                <Link className="text-decoration-none text-muted">
                <li>Subscriptions</li>
                </Link>

                <Link className="text-decoration-none text-muted">
                <li>Shop by Name</li>
                </Link>
              </ul>
            </div>
          </li>

          <li className="nav-item dropdown-hover">
            <a href="/" className="nav-link fw-semibold"> SEEDS </a>
            <div className="mega-menu">
              <ul className="list-unstyled">
                <li>Flower Seeds</li>
                <li>Vegetable Seeds</li>
                <li>Microgreen Seeds</li>
                <li>Herb Seeds</li>
                <li>Flower Bulbs</li>
                <li>Fruit Seeds</li>
                <li>Tree & Grass Seeds</li>
                <li>Seeds Kits</li>
              </ul>
            </div>
          </li>

          <li className="nav-item dropdown-hover">
            <a href="/" className="nav-link fw-semibold"> POTS & PLANTERS </a>
            <div className="mega-menu">
              <ul className="list-unstyled">
                <li>Plastic Pots</li>
                <li>Ceramic Pots</li>
                <li>Metal Planters</li>
                <li>Wooden Planters</li>
                <li>3D Printed Pots</li>
                <li>Hanging Planters</li>
                <li>Plant Stands</li>
                <li>Seedling trays</li>
                <li>Basket Planters</li>
              </ul>
            </div>
          </li>

          <li className="nav-item dropdown-hover">
            <a href="/" className="nav-link fw-semibold"> PLANT CARE </a>
            <div className="mega-menu">
              <ul className="list-unstyled">
                <li>Potting Mix & Fertilizers</li>
                <li>Garden Tools</li>
                <li>Watering Tools & Accessories</li>
                <li>Garden Decors & Accessories</li>
                <li>Pest Control</li>
                <li>Video Consultation - Doctor Green</li>
              </ul>
            </div>
          </li>

          <li className="nav-item">
            <a href="/" className="nav-link fw-semibold"> GIFTING </a>
          </li>

          <li className="nav-item">
            <a href="/" className="nav-link fw-semibold"> CORPORATE GIFTS </a>
          </li>

          <li className="nav-item">
            <a href="/" className="nav-link fw-semibold"> GARDEN SERVICES </a>
          </li>

          <li className="nav-item">
            <a href="/" className="nav-link fw-semibold"> BLOG </a>
          </li>

          <li className="nav-item">
            <a href="/" className="nav-link fw-semibold"> OFFERS </a>
          </li>

        </ul>
      </div>
    </nav>
  );
}
export default Navbar;
