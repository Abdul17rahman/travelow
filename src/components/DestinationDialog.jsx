export default function DestinationDialog({ destination, onClose }) {
  if (!destination) return null;
  return (
    <dialog
      open
      className="destination-dialog"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      style={{ "--c1": destination.c1, "--c2": destination.c2 }}
    >
      <div className="dhead">
        <img
          src={destination.image}
          alt={destination.alt}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
        <button className="dclose" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <div>
          <h3>{destination.name}</h3>
          <span>{destination.country}</span>
        </div>
      </div>
      <div className="dbody">
        <p className="lead" style={{ color: "var(--mut-l)" }}>
          {destination.long}
        </p>
        <ul>
          {destination.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a className="btn btn-coral" href="launch.html">
          Get Early Access
        </a>
      </div>
    </dialog>
  );
}
