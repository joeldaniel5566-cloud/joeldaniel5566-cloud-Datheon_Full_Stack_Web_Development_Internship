import React, { useState, useEffect } from "react";

function CartDescription({ description }) {
  const [expanded, setExpanded] = useState(false);

  if (!description) return null;

  return (
    <p className="cart-description">
      {expanded
        ? description
        : `${description.slice(0, 120)}${description.length > 120 ? "..." : ""}`}
      {description.length > 120 && (
        <span
          className="description-toggle"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? " Read less" : " Read more"}
        </span>
      )}
    </p>
  );
}

function Cart(props) {
  const [showSummaryButton, setShowSummaryButton] = useState(true);

  useEffect(() => {
    function handleScroll() {
      const summary = document.querySelector(".cart-summary");

      if (!summary) return;

      const summaryPosition = summary.getBoundingClientRect();

      setShowSummaryButton(summaryPosition.top > window.innerHeight);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="cart-container">
      <h1>Your Shopping Cart</h1>

      <p className="cart-count">
        Cart Items: {props.cart.reduce((sum, item) => sum + item.quantity, 0)}
      </p>

      {props.orderPlaced && (
        <div className="order-success">Order Placed Successfully! 🎉</div>
      )}

      {props.cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty 🛒</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {props.cart.map((item) => (
              <div className="cart-item" key={item.title}>
                <div className="cart-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-product-image"
                  />
                </div>

                <div className="cart-product-details">
                  <h3>{item.title}</h3>

                  <p className="cart-category">{item.category.toUpperCase()}</p>

                  <CartDescription description={item.description || ""} />

                  <div className="price-qty">
                    <p className="cart-price">
                      Price: ₹{item.price.toFixed(2)}
                    </p>

                    <div className="total-qty">
                      <p className="item-total">
                        Item Total: ₹{(item.price * item.quantity).toFixed(2)}
                      </p>

                      <div className="quantity-controls">
                        <span>Quantity:</span>

                        <button
                          onClick={() => props.handleDecreaseQty(item.title)}
                        >
                          −
                        </button>

                        <span className="quantity-number">{item.quantity}</span>

                        <button
                          onClick={() => props.handleIncreaseQty(item.title)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => props.handleRemoveFromCart(item.title)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary" id="cart-summary">
            <h2>Order Summary</h2>

            <p>
              <span>Subtotal:</span>
              <span>₹{props.subtotal.toFixed(2)}</span>
            </p>

            <p>
              <span>Tax (5%):</span>
              <span>₹{props.tax.toFixed(2)}</span>
            </p>

            <p>
              <span>Shipping:</span>
              <span>₹{props.shipping.toFixed(2)}</span>
            </p>

            <h3>
              <span>Total:</span>
              <span>₹{props.total.toFixed(2)}</span>
            </h3>

            <button
              className="checkout-btn"
              onClick={props.handleCheckout}
              disabled={props.cart.length === 0}
            >
              Checkout
            </button>
            {props.cart.length > 0 && showSummaryButton && (
              <button
                className="mobile-summary-btn"
                onClick={() =>
                  document.querySelector(".cart-summary")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
              >
                Order Summary ↓
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
