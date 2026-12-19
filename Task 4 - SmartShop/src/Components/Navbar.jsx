
import React from "react";
import "./Navbar.css";

function Navbar(props) {
  return (
    <nav className="navbar">
      <h2>SmartShop</h2>

      <div className="navbar-buttons">
        <button onClick={() => props.setPage("shop")}>
          Home
        </button>

        <button onClick={() => props.setPage("cart")}>
          Cart
          <span className="cart-badge">{props.totalItems}</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
