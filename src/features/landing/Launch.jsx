import { useEffect, useState } from "react";
import Header from "../../components/Header";

import Logo from "../../components/Logo";

import "./landing.css";

// function WaitlistForm({ type }) {
//   const [status, setStatus] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const isProvider = type === "provider";
//   const prefix = isProvider ? "provider" : "traveller";

//   async function handleSubmit(event) {
//     event.preventDefault();
//     setLoading(true);
//     setStatus("");

//     const form = event.currentTarget;
//     if (!form.checkValidity()) {
//       form.reportValidity();
//       return;
//     }
//     const formData = new FormData(e.target);

//     formData.append("access_key", "YOUR_WEB3FORMS_ACCESS_KEY");

//     formData.append("subject", "New Travelow Early Access Signup");

//     formData.append("from_name", "Travelow Website");

//     try {
//       const response = await fetch("https://api.web3forms.com/submit", {
//         method: "POST",
//         body: formData,
//       });

//       const result = await response.json();

//       if (result.success) {
//         setStatus("You're on the list! We'll be in touch.");
//         e.target.reset();
//       } else {
//         setStatus("Something went wrong. Please try again.");
//       }
//     } catch {
//       setStatus("Unable to submit. Please check your connection.");
//     } finally {
//       setLoading(false);
//     }
//     setSubmitted(true);
//   }

//   if (submitted) {
//     return (
//       <div className="ok" role="status">
//         <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
//           <circle
//             cx="32"
//             cy="32"
//             r="28"
//             stroke="currentColor"
//             strokeWidth="3"
//           />
//           <path
//             d="m18 33 9 9 19-21"
//             stroke="currentColor"
//             strokeWidth="4"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//         <h3>You're on the list!</h3>
//         <button
//           className={`btn ${isProvider ? "btn-dark" : "btn-coral"}`}
//           type="button"
//           onClick={() => setSubmitted(false)}
//         >
//           Submit another response
//         </button>
//       </div>
//     );
//   }

//   return (
//     <form noValidate onSubmit={handleSubmit}>
//       <div className="field">
//         <label htmlFor={`${prefix}-fullName`}>Name</label>
//         <input
//           id={`${prefix}-fullName`}
//           name="fullName"
//           type="text"
//           required
//           autoComplete="name"
//         />
//         <div className="err" aria-live="polite" />
//       </div>
//       <div className="field">
//         <label htmlFor={`${prefix}-email`}>Email address</label>
//         <input
//           id={`${prefix}-email`}
//           name="email"
//           type="email"
//           required
//           autoComplete="email"
//         />
//         <div className="err" aria-live="polite" />
//       </div>
//       {isProvider ? (
//         <>
//           <div className="field">
//             <label htmlFor="provider-business">Business name (optional)</label>
//             <input id="provider-business" name="business" type="text" />
//             <div className="err" aria-live="polite" />
//           </div>
//           <div className="field">
//             <label htmlFor="provider-country">Country</label>
//             <input
//               id="provider-country"
//               name="country"
//               type="text"
//               required
//               autoComplete="country-name"
//             />
//             <div className="err" aria-live="polite" />
//           </div>
//           <div className="field">
//             <label htmlFor="provider-category">Category</label>
//             <select
//               id="provider-category"
//               name="category"
//               required
//               defaultValue=""
//             >
//               <option value="">Choose one</option>
//               <option value="accommodation">Accommodation</option>
//               <option value="tour-guide">Tour guide</option>
//               <option value="transport">Transport</option>
//             </select>
//             <div className="err" aria-live="polite" />
//           </div>
//           <div className="field">
//             <label htmlFor="provider-description">
//               Service offered (optional)
//             </label>
//             <textarea id="provider-description" name="description" rows="3" />
//             <div className="err" />
//           </div>
//           <button className="btn btn-dark" type="submit">
//             Join the Provider Waitlist
//           </button>
//         </>
//       ) : (
//         <>
//           <div className="field">
//             <label htmlFor="traveller-country">Country of residence</label>
//             <input
//               id="traveller-country"
//               name="country"
//               type="text"
//               required
//               autoComplete="country-name"
//             />
//             <div className="err" aria-live="polite" />
//           </div>
//           <div className="field">
//             <label htmlFor="traveller-interest">
//               Travel interest (optional)
//             </label>
//             <select id="traveller-interest" name="interest" defaultValue="">
//               <option value="">Choose one</option>
//               <option value="local">Local trips</option>
//               <option value="regional">Regional trips</option>
//               <option value="international">International trips</option>
//               <option value="all">All of them</option>
//             </select>
//             <div className="err" aria-live="polite" />
//           </div>
//           <button className="btn btn-coral" type="submit">
//             Join the Traveller Waitlist
//           </button>
//         </>
//       )}
//       {/* <p className="demo">
//         Frontend demonstration: nothing is sent or stored until a backend is
//         connected.
//       </p> */}
//     </form>
//   );
// }

function WaitlistForm({ type }) {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isProvider = type === "provider";
  const prefix = isProvider ? "provider" : "traveller";

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setStatus("");

    // Browser validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setLoading(true);

    const formData = new FormData(form);

    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    formData.append(
      "subject",
      isProvider ? "New Travel Partner Signup" : "New Traveller Signup",
    );

    formData.append("from_name", "Travelow Website");
    formData.append("waitlist_type", prefix);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        setSubmitted(true);
      } else {
        setStatus(result.message || "Submission failed. Please try again.");
      }
    } catch (error) {
      setStatus("Unable to submit. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="ok" role="status" aria-live="polite">
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="m18 33 9 9 19-21"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <h3>
          {isProvider ? "Thanks for your interest!" : "You're on the list!"}
        </h3>

        <p>
          {isProvider
            ? "We've received your details. Our team will be in touch as Travelow grows."
            : "Your early-access registration was successful. We'll keep you updated on our launch."}
        </p>

        <button
          className={`btn ${isProvider ? "btn-dark" : "btn-coral"}`}
          type="button"
          onClick={() => setSubmitted(false)}
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={`${prefix}-fullName`}>Name</label>
        <input
          id={`${prefix}-fullName`}
          name="fullName"
          type="text"
          required
          autoComplete="name"
        />
      </div>

      <div className="field">
        <label htmlFor={`${prefix}-email`}>Email address</label>
        <input
          id={`${prefix}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>

      {isProvider ? (
        <>
          <div className="field">
            <label htmlFor="provider-business">Business name (optional)</label>
            <input id="provider-business" name="business" type="text" />
          </div>

          <div className="field">
            <label htmlFor="provider-country">Country</label>
            <input
              id="provider-country"
              name="country"
              type="text"
              required
              autoComplete="country-name"
            />
          </div>

          <div className="field">
            <label htmlFor="provider-category">Category</label>
            <select
              id="provider-category"
              name="category"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Choose one
              </option>
              <option value="accommodation">Accommodation</option>
              <option value="tour-guide">Tour guide</option>
              <option value="transport">Transport</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="provider-description">
              Service offered (optional)
            </label>
            <textarea id="provider-description" name="description" rows="3" />
          </div>

          <button className="btn btn-dark" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Join the Partner Waitlist"}
          </button>
        </>
      ) : (
        <>
          <div className="field">
            <label htmlFor="traveller-country">Country of residence</label>
            <input
              id="traveller-country"
              name="country"
              type="text"
              required
              autoComplete="country-name"
            />
          </div>

          <div className="field">
            <label htmlFor="traveller-interest">
              Travel interest (optional)
            </label>
            <select id="traveller-interest" name="interest" defaultValue="">
              <option value="">Choose one</option>
              <option value="local">Local trips</option>
              <option value="regional">Regional trips</option>
              <option value="international">International trips</option>
              <option value="all">All of them</option>
            </select>
          </div>

          <button className="btn btn-coral" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Join the Traveller Waitlist"}
          </button>
        </>
      )}

      {status && (
        <p className="form-status error" role="alert">
          {status}
        </p>
      )}
    </form>
  );
}

export default function Launch() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div id="prog" style={{ width: `${scrollProgress}%` }} />

      <Header scrollProgress={scrollProgress} />

      <main>
        <section className="light" style={{ paddingBottom: 20 }}>
          <div className="wrap" id="waitlist">
            <div className="ticket">
              <div className="stub">
                <h2>Your next journey starts with us.</h2>
                <p className="lead">
                  Be among the first to discover a smarter, simpler way to
                  explore destinations, plan unforgettable trips and find travel
                  options that fit your budget.
                  <br />
                  Join the early-access list. Your next adventure is closer than
                  you think.
                </p>
                <p className="admit">
                  HERE'S A SPECIAL INVITATION &middot; TRAVELLER
                </p>
              </div>
              <div className="form">
                <WaitlistForm type="traveller" />
              </div>
            </div>
          </div>
        </section>

        <section className="prov sand" id="providers">
          <div className="wrap in">
            <div>
              <h2>Become a Travelow Partner</h2>
              <p className="lead" style={{ marginTop: 12, fontSize: "1rem" }}>
                Travelow is bringing accommodation owners, tour guides and
                transport operators together on a single platform to help
                travellers discover, plan and experience more. <br />
                Whether you run a hotel, manage holiday apartments, offer guided
                tours or provide transport services, there's a place for your
                business in the Travelow network.
              </p>
              <p style={{ marginTop: 12, fontSize: "1rem", fontWeight: 600 }}>
                Join our growing network of travel partners.
              </p>
              <ul className="pcats">
                <li>
                  <b>Accommodation Partners</b>Hotels, lodges, apartments,
                  guesthouses, villas and other accommodation businesses.
                </li>
                <li>
                  <b>Tour & Experience Partners</b>Independent guides, tour
                  operators and local experience providers.
                </li>
                <li>
                  <b>Transport Partners</b>Car owners, vehicle rental companies,
                  chauffer services and transport operators.
                </li>
              </ul>
            </div>
            <div className="pform">
              <WaitlistForm type="provider" />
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
                A one-stop travel platform to discover destinations and explore
                your travel options in one place.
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
                  <a href="/#explore">Destinations</a>
                </li>
                <li>
                  <a href="/#how">How it works</a>
                </li>
                <li>
                  <a href="/#build">Build a trip</a>
                </li>
                <li>
                  <a href="/#faq">FAQ</a>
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
              © {new Date().getFullYear()} Travelow. All rights reserved.
            </span>
            <a className="partner" href="#providers">
              Partner with Travelow
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
