import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../components/Logo";
import "./Landing.css";
import Header from "../../components/Header";
import DestinationDialog from "../../components/DestinationDialog";

const imgBase = `${import.meta.env.BASE_URL}`;

const destinations = [
  {
    name: "Zanzibar",
    country: "Tanzania",
    category: "beach",
    image: `${imgBase}/assets/images/zanzibar.jpg`,
    alt: "Turquoise sea and white sand beach in Zanzibar",
    description:
      "Powder-white sand, spice markets and warm Indian Ocean water.",
    long: "Stone Town sits beside some of East Africa’s most loved beaches, with a mix of Swahili culture, spice tours and clear water.",
    highlights: [
      "Wander the old streets of Stone Town",
      "Swim and snorkel on the coast",
      "Take a spice farm tour",
    ],
    c1: "#3FD3C2",
    c2: "#0b4a52",
  },
  {
    name: "Kasese",
    country: "Uganda",
    category: "city",
    image: `${imgBase}/assets/images/kasese.jpg`,
    alt: "Kasese city street with mountains in the background",
    description:
      "A gateway to the Rwenzori mountains and Queen Elizabeth National Park.",
    long: "Explore the Rwenzori mountains, Queen Elizabeth National Park and the nearby crater lakes, with a mix of wildlife, hiking and local culture.",
    highlights: [
      "Ride a boat on the Kazinga Channel",
      "Quest for the Big Five in Queen Elizabeth National Park",
      "Hike in the Rwenzori mountains",
    ],
    c1: "#FF7A5C",
    c2: "#3b1c2e",
  },
  {
    name: "Serengeti",
    country: "Tanzania",
    category: "wild",
    image: `${imgBase}/assets/images/serengeti.jpg`,
    alt: "Acacia tree on the Serengeti plains at sunset",
    description: "Open plains, big skies and wildlife at dawn.",
    long: "One of Africa’s most famous national parks, known for wide grasslands and game drives that start at first light.",
    highlights: [
      "Go on a game drive at sunrise",
      "Watch for lions, elephants and giraffes",
      "Stay in a lodge or tented camp",
    ],
    c1: "#FFB45A",
    c2: "#6e3510",
  },
  {
    name: "Kyoto",
    country: "Japan",
    category: "city",
    image: `${imgBase}/assets/images/kyoto.jpg`,
    alt: "Red torii gates in Kyoto",
    description: "Temples, tea houses and quiet lanes worth getting lost in.",
    long: "Japan’s old capital pairs historic temples and gardens with narrow lanes, tea houses and seasonal food.",
    highlights: [
      "Walk through shrine gates and gardens",
      "Explore the Gion district",
      "Try a traditional tea ceremony",
    ],
    c1: "#FF7A5C",
    c2: "#3b1c2e",
  },
  {
    name: "Masai Mara",
    country: "Kenya",
    category: "wild",
    image: `${imgBase}/assets/images/masai-mara.jpg`,
    alt: "Masai Mara wildlife reserve",
    description: "Savannahs, big skies and wildlife at dawn.",
    long: "One of Africa’s most famous national parks, known for wide grasslands and game drives that start at first light.",
    highlights: [
      "Walk through the savannah with a guide",
      "Explore the reserve on a game drive",
      "Try a traditional tea ceremony",
    ],
    c1: "#FF7A5C",
    c2: "#3b1c2e",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    category: "mount",
    image: `${imgBase}/assets/images/alps.jpg`,
    alt: "Snow-capped Swiss Alps above a lake",
    description: "Scenic rail journeys, alpine lakes and high trails.",
    long: "Tall peaks, clear lakes and mountain villages, easy to reach by some of the world’s most scenic train routes.",
    highlights: [
      "Ride a panoramic mountain train",
      "Hike alpine trails",
      "Relax by a lake in a mountain village",
    ],
    c1: "#9fd8ff",
    c2: "#12324a",
  },
  {
    name: "Maldives",
    country: "Maldives",
    category: "beach",
    image: `${imgBase}/assets/images/maldives.jpg`,
    alt: "Overwater villas on a Maldives lagoon",
    description: "Lagoons, reefs and slow days by the water.",
    long: "A scattering of low islands and atolls known for calm lagoons, coral reefs and overwater stays.",
    highlights: [
      "Snorkel over coral reefs",
      "Stay in an overwater villa",
      "Spend slow days on quiet sandbanks",
    ],
    c1: "#5ee6d5",
    c2: "#0a5560",
  },
  {
    name: "Lisbon",
    country: "Portugal",
    category: "city",
    image: `${imgBase}/assets/images/lisbon.jpg`,
    alt: "Yellow tram in a Lisbon street",
    description: "Hilltop views, tiled streets and long seafood lunches.",
    long: "A hilly coastal capital of tiled facades, old trams and sunny viewpoints over the river.",
    highlights: [
      "Ride a tram through Alfama",
      "Taste fresh seafood and custard tarts",
      "Watch sunset from a hilltop viewpoint",
    ],
    c1: "#ffd27a",
    c2: "#6b2a2f",
  },
  {
    name: "Cairo",
    country: "Egypt",
    category: "city",
    image: `${imgBase}/assets/images/cairo.jpg`,
    alt: "Pyramids of Giza in the distance",
    description: "Ancient history, bustling markets and delicious cuisine.",
    long: "A historic city known for its ancient monuments, vibrant markets and rich culinary scene.",
    highlights: [
      "Explore the Pyramids of Giza and the Sphinx.",
      "Visit the Egyptian Museum and learn about ancient artifacts.",
      "Stroll through the Khan El Khalili bazaar and sample local street food.",
    ],
    c1: "#ffd27a",
    c2: "#6b2a2f",
  },
];

const faqs = [
  [
    "What is Travelow?",
    "Travelow is a travel platform built to help people take ownership of their travel planning and discover new destinations.",
  ],
  [
    "How does Travelow work?",
    "You choose a date and destination, explore the options available, then put together a trip that fits your preferences and budget.",
  ],
  [
    "Can I plan trips within my own country?",
    "Yes. Travelow is designed for local trips as well as regional and international trips.",
  ],
  [
    "Can I plan international trips?",
    "Yes. You will be able to plan journeys to destinations around the world.",
  ],
  [
    "How can I customise my trip?",
    "You choose the parts you need, such as accommodation, transport or experiences, and leave out the rest.",
  ],
  [
    "Can I travel with family or friends?",
    "Yes. Travel solo, with a partner, with family or with a group of friends.",
  ],
  [
    "What can I arrange through Travelow?",
    "Travelow is built so that travellers can arrange tickets, hotels, accommodation, guides and logistics in one place. Availability will be shared when we launch.",
  ],
  [
    "When will Travelow launch?",
    "We are counting down to launch. See the launch page for the date, and join the early-access list to hear first.",
  ],
];

const services = [
  ["Tickets", "Flights, trains and attractions"],
  ["Hotels", "Rooms and resorts"],
  ["Accommodation", "Apartments, lodges, guesthouses, villas"],
  ["Guides", "Local guides and tour companies"],
  ["Logistics", "Transfers, car rental and transport"],
];

export default function Landing() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDestination, setActiveDestination] = useState(0);
  const [filter, setFilter] = useState("all");
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [travellerType, setTravellerType] = useState("Solo");
  const [budget, setBudget] = useState(1000);
  const [selectedServices, setSelectedServices] = useState([
    "Tickets",
    "Hotels",
  ]);
  const [openFaq, setOpenFaq] = useState(0);

  const active = destinations[activeDestination];
  const visibleDestinations = useMemo(
    () =>
      destinations.filter(
        (item) => filter === "all" || item.category === filter,
      ),
    [filter],
  );

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const timer = window.setInterval(() => {
      setActiveDestination((current) => (current + 1) % destinations.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selectedDestination) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedDestination(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selectedDestination]);

  const toggleService = (service) => {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  };

  return (
    <>
      <div id="prog" style={{ width: `${scrollProgress}%` }} />

      <Header scrollProgress={scrollProgress} />

      <main>
        <section
          className="hero"
          id="home"
          style={{ "--c1": active.c1, "--c2": active.c2 }}
        >
          <svg
            className="px arcs"
            data-d="10"
            viewBox="0 0 1440 800"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            fill="none"
            stroke="#35D1C0"
            strokeWidth="1.2"
            strokeDasharray="3 9"
            strokeLinecap="round"
          >
            <path d="M-40 640Q380 120 900 300T1500 80" />
            <path d="M-40 760Q520 300 980 470T1500 330" stroke="#8FD9D0" />
            <circle cx="900" cy="300" r="4" fill="#35D1C0" stroke="none" />
            <circle cx="980" cy="470" r="4" fill="#8FD9D0" stroke="none" />
          </svg>
          <div className="wrap">
            <div>
              <h1>Don't just think about it.</h1>
              <p className="sub">
                From weekend escapes to unforgettable adventures, discover
                destinations, find the best deals, and build a trip that fits
                your budget. Your next trip starts right here.
              </p>
              <div className="acts">
                <Link className="btn btn-coral" to="/launch#waitlist">
                  Get Ready
                </Link>
                <a className="btn" href="#explore">
                  Explore Travelow
                </a>
              </div>
            </div>
            <div className="pass">
              <div className="top">
                <span>TRAVELOW</span>
                <span>Boarding Pass</span>
              </div>
              <div className="route">
                <small>NEXT STOP</small>
                <div className="city">{active.name}</div>
                <div className="path">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M2 14l20-9-7 17-3-7z" />
                  </svg>
                </div>
                <small>{active.country}</small>
              </div>
              <div className="meta">
                <div>
                  <small>PASSENGER</small>
                  <span>Abdul Rahman</span>
                </div>
                <div>
                  <small>GATE</small>
                  <span>Terminal 1A</span>
                </div>
                <div>
                  <small>STATUS</small>
                  <span>
                    <i className="dot" />
                    Boarding soon
                  </span>
                </div>
                <div>
                  <small>TRAVELLING</small>
                  <span>Solo or together</span>
                </div>
              </div>
              <div className="cut" />
              <div className="bar">
                <div className="code" />
                <button
                  className="nextbtn"
                  type="button"
                  onClick={() =>
                    setActiveDestination(
                      (current) => (current + 1) % destinations.length,
                    )
                  }
                >
                  Next destination
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="tiles">
          <div className="wrap">
            <div className="tile">
              <div className="ico">
                <span>⌖</span>
              </div>
              <b>Local</b>
              <span>Weekends close to home.</span>
            </div>
            <div className="tile">
              <div className="ico">
                <span>↗</span>
              </div>
              <b>Regional</b>
              <span>Neighbouring countries.</span>
            </div>
            <div className="tile">
              <div className="ico">
                <span>◎</span>
              </div>
              <b>Global</b>
              <span>Across continents.</span>
            </div>
            <div className="tile">
              <div className="ico">
                <span>♧</span>
              </div>
              <b>Solo to Group</b>
              <span>Partners, Family, Friends</span>
            </div>
          </div>
        </div>

        <section className="sec light" id="explore" style={{ paddingTop: 70 }}>
          <div className="wrap">
            <h2 style={{ maxWidth: "16ch" }}>
              Pick a place. Set a date. We'll help make it happen.
            </h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Beaches, cities, national parks, islands and mountains. Tap a
              destination for a closer look.
            </p>
            <div
              className="chips"
              role="group"
              aria-label="Filter destinations"
            >
              {[
                ["all", "All"],
                ["beach", "Beaches & islands"],
                ["city", "Cities"],
                ["wild", "Wildlife"],
                ["mount", "Mountains"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className="chip"
                  data-f={key}
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="dgrid">
              {visibleDestinations.map((destination) => (
                <button
                  className="dc"
                  key={destination.name}
                  // onClick={() => setSelectedDestination(destination)}
                  style={{ "--c1": destination.c1, "--c2": destination.c2 }}
                >
                  <img
                    src={destination.image}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.remove();
                    }}
                  />
                  <span className="badge">
                    {destination.category === "wild"
                      ? "Wildlife"
                      : destination.category === "mount"
                        ? "Mountains"
                        : destination.category === "city"
                          ? "Cities"
                          : "Beach"}
                  </span>
                  <span className="body">
                    <span className="where">{destination.where}</span>
                    <h3>{destination.name}</h3>
                    <p>{destination.description}</p>
                    {/* <span className="go">Quick look →</span> */}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="sec steps" id="how">
          <div className="wrap">
            <h2>Travel planning at your convenience.</h2>
            <div className="srow">
              <div className="step">
                <h3>Choose your destination</h3>
                <p>Tell us where you want to go and when.</p>
              </div>
              <div className="step">
                <h3>Explore your options</h3>
                <p>
                  Find suitable travel, accommodation and experience options.
                </p>
              </div>
              <div className="step">
                <h3>Build your journey</h3>
                <p>
                  Put together a trip that suits your preferences and budget.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec light" id="build">
          <div className="wrap bld">
            <div>
              <h2>Your trip. Your preferences. Your budget.</h2>
              <p className="lead" style={{ marginTop: 16 }}>
                Not every traveller wants the same experience. Build a
                personalised trip by choosing the destinations, accommodation,
                transport and experiences that matter to you.
              </p>
              <ul className="ticks">
                <li>Customise your travel plans.</li>
                <li>Choose the services you actually need.</li>
                <li>Add or remove components.</li>
                <li>Work within your preferred budget.</li>
                <li>Plan solo, with a partner, family or friends.</li>
                <li>
                  Arrange tickets, hotels, accommodation, guides and logistics
                  in one place.
                </li>
              </ul>
            </div>
            <div>
              <div
                className="bpanel"
                id="builder"
                aria-label="Trip builder preview"
              >
                <div className="bhead">
                  <b>Trip builder</b>
                  <span className="pill">Preview</span>
                </div>
                <div className="bl">Travelling as</div>
                <div className="seg" id="bSeg" role="group">
                  {["Solo", "Partner", "Family", "Friends"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={travellerType === type}
                      onClick={() => setTravellerType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <div className="bl">Your budget</div>
                <div className="budget">
                  <b>${Number(budget).toLocaleString("en-US")}</b>
                  <small>USD, Whole trip</small>
                </div>
                <input
                  type="range"
                  id="bBudget"
                  min="200"
                  max="10000"
                  step="100"
                  value={budget}
                  aria-label="Trip budget in US dollars"
                  onChange={(event) => setBudget(Number(event.target.value))}
                  style={{
                    "--p": `${((budget - 200) / (10000 - 200)) * 100}%`,
                  }}
                />
                <div className="bl">Services you need</div>
                <div className="svcs">
                  {services.map(([name, description]) => (
                    <button
                      key={name}
                      type="button"
                      className="svc"
                      aria-pressed={selectedServices.includes(name)}
                      onClick={() => toggleService(name)}
                    >
                      <span className="ck" />
                      <span>
                        <b>{name}</b>
                        <small>{description}</small>
                      </span>
                    </button>
                  ))}
                </div>
                <div className="bsum" id="bOut" aria-live="polite">
                  <b>{travellerType}</b> trip, budget up to{" "}
                  <b>${Number(budget).toLocaleString("en-US")}</b>.{" "}
                  {selectedServices.length ? (
                    <>
                      Services:{" "}
                      <b>{selectedServices.join(", ").toLowerCase()}</b>.
                    </>
                  ) : (
                    "Pick the services you need."
                  )}
                </div>
                <Link
                  className="btn btn-coral"
                  style={{ marginTop: 20 }}
                  to="/launch#waitlist"
                >
                  Build
                </Link>
              </div>
              <p className="bnote">
                Preview only: the trip builder and bookings open at launch.
                Nothing here is saved or booked.
              </p>
            </div>
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <h2>Why Travelow?</h2>
            <div className="wgrid">
              {[
                [
                  "Everything in one place",
                  "Destinations, stays, transport and experiences, together.",
                ],
                [
                  "Flexible trip planning",
                  "Change your plans as your ideas change.",
                ],
                [
                  "Options for different budgets",
                  "From simple getaways to special occasions.",
                ],
                [
                  "Local, regional and international",
                  "A weekend nearby or a trip across the world.",
                ],
                [
                  "Experiences that match your interests",
                  "Nature, culture, food, adventure or rest.",
                ],
                [
                  "More control over your journey",
                  "You decide what goes in and what stays out.",
                ],
              ].map(([title, body]) => (
                <div key={title}>
                  <i />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec light" style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <div className="finalbox">
              <h2>
                There's a whole world out there. Don't just dream about it.
              </h2>
              <p>
                Be among the first to experience a simpler way of discovering
                and planning a trip. <br /> Sign up for early access and stand a
                chance to win a fully paid trip.
              </p>
              <Link className="btn btn-coral" to="/launch#waitlist">
                Start here
              </Link>
            </div>
          </div>
        </section>

        <section className="sec light" id="faq">
          <div className="wrap">
            <h2 className="center">Still curious?</h2>
            <div className="faq">
              {faqs.map(([question, answer], index) => (
                <details
                  key={question}
                  open={openFaq === index}
                  onToggle={(event) => {
                    if (event.currentTarget.open) setOpenFaq(index);
                  }}
                >
                  <summary
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenFaq((current) => (current === index ? -1 : index));
                    }}
                  >
                    {question}
                  </summary>
                  <div className="ans">
                    <p>{answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="fgrid">
            <div>
              <Logo />
              <p>
                A one-stop travel platform that gives you full control over your
                trips.
              </p>
              <div className="soc">
                <a href="#" aria-label="Instagram">
                  IG
                </a>
                <a href="#" aria-label="Facebook">
                  FB
                </a>
                <a href="#" aria-label="X">
                  X
                </a>
                <a href="#" aria-label="YouTube">
                  YT
                </a>
              </div>
            </div>
            <div>
              <h3>Explore</h3>
              <ul>
                <li>
                  <a href="#explore">Destinations</a>
                </li>
                <li>
                  <a href="#how">How it works</a>
                </li>
                <li>
                  <a href="#build">Build a trip</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">Terms</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="fbot">
            <span>
              © <span>{new Date().getFullYear()}</span> Travelow. All rights
              reserved.
            </span>

            <Link className="partner" to="/launch#providers">
              Partner with Travelow
            </Link>
          </div>
        </div>
      </footer>

      <DestinationDialog
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
      />
    </>
  );
}
