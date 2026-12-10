import NavItem from "./NavItem";

const items = [
  //   {
  //     name: "Home",
  //     to: "/#home",
  //   },
  {
    name: "Explore",
    to: "/#explore",
  },
  {
    name: "How it works",
    to: "/#how",
  },
  {
    name: "Build a trip",
    to: "/#build",
  },
  {
    name: "FAQ",
    to: "/#faq",
  },
  {
    name: "Get Ready",
    to: "/launch",
  },
];

function Navbar({ setMenuOpen, menuOpen }) {
  return (
    <nav className={`nav ${menuOpen ? "open" : ""}`} id="nav" aria-label="Main">
      {items.map((it) => (
        <NavItem
          key={it.name}
          item={it.name}
          to={it.to}
          handleClick={setMenuOpen}
        />
      ))}
    </nav>
  );
}

export default Navbar;
