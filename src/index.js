import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { useEffect, useState } from "react";

/* ================================
   CONFIG (easy to update later)
================================ */
const LINKEDIN_URL = "https://www.linkedin.com/in/james-bideveloper/";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

/* ================================
   HEADER / NAV
================================ */
function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header
      className="header"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto auto",
        alignItems: "center",
      }}
    >
      {/* LEFT SPACER */}
      <div />

      {/* CENTER TITLE (extra yellow line removed) */}
      <h1 style={{ textAlign: "center" }}>Fast React Pizza Co.</h1>

      {/* RIGHT ACTIONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: "12px",
        }}
      >
        {/* PROFILE IMAGE */}
        <img
          src="picture.jpg"
          alt="James Isaac"
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            objectFit: "cover",
            objectPosition: "top",
            border: "2px solid var(--color-primary)",
            position: "absolute",
            top: "3.2rem",
            right: "13rem",
          }}
        />

        {/* LINKEDIN ICON */}
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          style={{
            display: "flex",
            alignItems: "center",
            color: "inherit",
            position: "absolute",
            top: "4rem",
            right: "19rem",
          }}
        >
          <LinkedInIcon />
        </a>

        {/* DARK MODE */}
        <button
          className="theme-toggle"
          onClick={() => setDark((prev) => !prev)}
          aria-label="Toggle dark mode"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </header>
  );
}

function LinkedInIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.23 0zM7.06 20.45H3.56V9h3.5v11.45zM5.31 7.43c-1.12 0-2.03-.9-2.03-2.02 0-1.12.91-2.02 2.03-2.02s2.03.9 2.03 2.02c0 1.12-.91 2.02-2.03 2.02zM20.45 20.45h-3.5v-5.56c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.65h-3.5V9h3.36v1.56h.05c.47-.89 1.62-1.85 3.33-1.85 3.56 0 4.21 2.35 4.21 5.41v6.33z" />
    </svg>
  );
}

/* ================================
   MENU
================================ */
function Menu() {
  const pizzas = pizzaData;
  const numPizzas = pizzas.length;

  return (
    <main className="menu">
      <h2>Our menu</h2>

      {numPizzas > 0 ? (
        <>
          <p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All
            from our stone oven, all organic, all delicious.
          </p>

          <ul className="pizzas">
            {pizzas.map((pizza) => (
              <Pizza pizzObj={pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>We're still working on our menu. Please come back later 😊</p>
      )}
    </main>
  );
}

function Pizza({ pizzObj }) {
  return (
    <li className={`pizza-card ${pizzObj.soldOut ? "sold-out" : ""}`}>
      <div className="img-wrap">
        <img src={pizzObj.photoName} alt={pizzObj.name} />
        {pizzObj.soldOut && <span className="badge">Sold Out</span>}
      </div>

      <div className="pizza-content">
        <h3>{pizzObj.name}</h3>
        <p>{pizzObj.ingredients}</p>

        <div className="pizza-footer">
          <span className="price">
            {pizzObj.soldOut ? "—" : `$${pizzObj.price}`}
          </span>
          {!pizzObj.soldOut && <span className="icon">🍕</span>}
        </div>
      </div>
    </li>
  );
}

/* ================================
   FOOTER
================================ */
function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <footer className="footer">
      {isOpen ? (
        <div className="order">
          <p>We're open until {closeHour}:00. Come visit us or order online</p>
          <button className="btn">Order</button>
        </div>
      ) : (
        <p>
          We're happy to welcome you between {openHour}:00 and {closeHour}:00.
        </p>
      )}

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          opacity: 0.85,
        }}
      >
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "inherit",
            textDecoration: "none",
          }}
        >
          <LinkedInIcon size={18} />
          <span>Connect with me on LinkedIn</span>
        </a>

        <span>© 2026 James Isaac. All rights reserved.</span>
      </div>
    </footer>
  );
}

/* ================================
   ROOT
================================ */
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
