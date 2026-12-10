import { Link } from "react-router-dom";

export default function NavItem({ item, to, handleClick }) {
  const isCTA = item === "Get Ready";
  return (
    <Link
      to={to}
      onClick={() => handleClick(false)}
      className={isCTA ? "btn btn-coral" : ""}
    >
      {item}
    </Link>
  );
}
