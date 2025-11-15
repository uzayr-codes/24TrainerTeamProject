import { useState } from "react";
import { FiSearch, FiShoppingCart, FiUser, FiX, FiChevronDown } from "react-icons/fi";
import "./header.css";

export default function Header() {
  const [showTopBar, setShowTopBar] = useState(true);

  return (
    <header>

      {/* Top Black Bar */}
      {showTopBar && (
        <div className="top-bar d-flex justify-content-center align-items-center position-relative">
          <p className="m-0 text-white">
            Sign up and get 20% off to your first order.{" "}
            <span className="signup-link">Sign Up Now</span>
          </p>

          <FiX
            className="close-icon"
            onClick={() => setShowTopBar(false)}
          />
        </div>
      )}

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg bg-white px-4 py-3">
        {/* Logo */}
        <a className="navbar-brand fw-bold fs-2">SHOP.CO</a>

        {/* Menu + Search + Icons Wrapper */}
        <div className="collapse navbar-collapse">

          {/* Menu */}
          <ul className="navbar-nav me-auto gap-4 ms-4">
            <li className="nav-item dropdown d-flex align-items-center">
              <a className="nav-link d-flex align-items-center gap-1">
                Shop <FiChevronDown size={16} />
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link">On Sale</a>
            </li>
            <li className="nav-item">
              <a className="nav-link">New Arrivals</a>
            </li>
            <li className="nav-item">
              <a className="nav-link">Brands</a>
            </li>
          </ul>

          {/* Search Bar */}
          <div className="search-box d-none d-lg-flex align-items-center px-3 py-2">
            <FiSearch className="me-2 text-secondary" />
            <input type="text" className="search-input" placeholder="Search for products..." />
          </div>

          {/* Icons */}
          <div className="d-flex align-items-center ms-4 gap-4 fs-4">
            <FiShoppingCart />
            <FiUser />
          </div>

        </div>
      </nav>
    </header>
  );
}
