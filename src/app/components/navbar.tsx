"use client";

import Link from "next/link";
import { useState } from "react";
import "./navbar.css";

export default function Navbar() {
  const [message, setMessage] = useState("");

  return (
    <div>
      <nav className="navbar navbar-expand-lg custom-navbar">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto gap-3">
              <li className="nav-item">
                <Link href="/" className="nav-link text-white">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/about-us" className="nav-link text-white">
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/contact-us" className="nav-link text-white">
                  Contact Us
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/events" className="nav-link text-white">
                  Events
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {message && <div className="nav-message">{message}</div>}
    </div>
  );
}
