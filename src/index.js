import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { useEffect, useState } from "react";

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

function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="header">
      <h1>Fast React Pizza Co.</h1>

      <button
        className="theme-toggle"
        onClick={() => setDark((prev) => !prev)}
        aria-label="Toggle dark mode"
      >
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>
    </header>
  );
}
// function Header() {
//   const style = {};
//   return (
//     <header className="header">
//       <h1 style={style}>Fast React Pizza Co.</h1>
//     </header>
//   );
// }

function Menu() {
  const pizzas = pizzaData;
  //const pizzas = [];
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
        <p>We're still working on our menu. please come back later 😊</p>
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

// function Pizza({ pizzObj }) {
//   return (
//     <li className={`pizza ${pizzObj.soldOut ? "sold-out" : ""}`}>
//       <img src={pizzObj.photoName} alt={pizzObj.name} />
//       <div>
//         <h3>{pizzObj.name}</h3>
//         <p>{pizzObj.ingredients}</p>
//         <span> {pizzObj.soldOut ? "SOLD OUT" : `$${pizzObj.price}`}</span>
//       </div>
//     </li>
//   );
// }

function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen);

  // if (hour >= openHour && hour <= closeHour) alert("We're currently open!");
  // else alert("Sorry we're closed");

  return (
    <footer className="footer ">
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
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
