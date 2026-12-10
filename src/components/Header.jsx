import { useState } from "react";
import Logo from "./Logo";
import Navbar from "./Navbar";

function Header({ scrollProgress }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className={`hdr ${scrollProgress > 1 ? "solid" : ""}`}>
      <div className="wrap">
        <Logo to="/#home" />
        <button
          className="burger"
          id="burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      </div>
    </header>
  );
}

export default Header;
