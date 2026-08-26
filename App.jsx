import { NavLink, Route, Routes } from "react-router-dom";
import ChatWidget from "./components/ChatWidget.jsx";
import Book from "./pages/Book.jsx";
import Contact from "./pages/Contact.jsx";
import Doctors from "./pages/Doctors.jsx";
import Home from "./pages/Home.jsx";
import { HOSPITAL } from "./data.js";

function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            +
          </span>
          {HOSPITAL.name}
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/doctors">Doctors</NavLink>
          <NavLink to="/book">Book</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <NavLink to="/book" className="btn btn-sm">
          Book Appointment
        </NavLink>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>{HOSPITAL.name}</strong>
          <p>A public demo site. No accounts, no patient database.</p>
        </div>
        <p className="muted">{HOSPITAL.hours}</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/book" element={<Book />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
