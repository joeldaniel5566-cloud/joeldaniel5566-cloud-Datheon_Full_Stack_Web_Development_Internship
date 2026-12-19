import React, { useState } from "react";
import "./ProductCard.css";

function ProductCard(props) {
  const [showFullDescription, setShowFullDescription] = useState(false);

  return (
    <div className="product-card">
      <img src={props.image} alt={props.name} />

      <h2>{props.name}</h2>

      <p>Category: {props.category}</p>

      <div className="product-description">
        <p>
          {showFullDescription
            ? props.description
            : `${props.description.slice(0, 120)}...`}

          <span
            className="description-toggle"
            onClick={() => setShowFullDescription(!showFullDescription)}
          >
            {showFullDescription ? " Read less" : " Read more"}
          </span>
        </p>
      </div>

      <p className="product-price">Price: ₹{props.price}</p>

      <p>⭐ Rating: {props.rating} / 5</p>

      <p>No. of Reviews: {props.review}</p>

      <button
        className="add-to-cart-btn"
        onClick={() =>
          props.handleAddToCart(
            props.name,
            props.category,
            props.price,
            props.image,
            props.description
          )
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
