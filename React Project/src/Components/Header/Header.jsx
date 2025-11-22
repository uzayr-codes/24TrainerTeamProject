import { useState } from "react";
import "./header.css";

export default function Header() {
  const [showTopBar, setShowTopBar] = useState(true);

  return (
    <header>

      {showTopBar && (
        <div className="top-bar d-flex justify-content-center align-items-center position-relative">
          <p className="m-0 text-white">
            Sign up and get 20% off to your first order.{" "}
            <span className="signup-link">Sign Up Now</span>
          </p>

          <i
            className="bi bi-x close-icon"
            type="button"
            onClick={() => setShowTopBar(false)}
          ></i>
        </div>
      )}

      <nav className="navbar navbar-expand-lg bg-white px-4 py-3">
        <div className="container-fluid">

          <a className="navbar-brand fw-bold fs-2">SHOP.CO</a>

          <div className="collapse navbar-collapse">

            <ul className="navbar-nav me-auto gap-4 ms-4">
              <li className="nav-item dropdown d-flex align-items-center">
                <a className="nav-link d-flex align-items-center gap-1">
                  Shop <i className="bi bi-chevron-down"></i>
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

            <div className="search-box d-none d-lg-flex align-items-center px-3 py-2">
              <i className="bi bi-search me-2 text-secondary"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search for products..."
              />
            </div>

            <div className="d-flex align-items-center ms-4 gap-4 fs-4">
              <i className="bi bi-cart"></i>
              <i className="bi bi-person"></i>
            </div>

          </div>
        </div>
      </nav>
    </header>
  );
}
