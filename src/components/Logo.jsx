import { Link } from "react-router-dom";
import "./Logo.css";

export default function Logo({ className = "", to = "/" }) {
  return (
    <Link
      to={to}
      className={`travelow-logo ${className}`}
      aria-label="Travelow home"
    >
      <span className="travelow-logo-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 17c3-6 6-9 10-10" strokeDasharray="2 3" />
          <path d="M13 4l6 3-3 6" />
        </svg>
      </span>

      <span className="travelow-logo-text">Travelow</span>
    </Link>
  );
}
