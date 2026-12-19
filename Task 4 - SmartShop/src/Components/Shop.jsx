import React from "react";
import ProductCard from "./ProductCard";

function Shop(props) {
  return (
    <div>
      <h1>Welcome To SmartShop !</h1>
      <p>Browse our products</p>

      <input
        onChange={(e) => props.setSearch(e.target.value)}
        className="searchBar"
        type="search"
        placeholder="Search for a product..."
      />

      <div className="selectCategory">
        <button onClick={() => props.setCategory("")}>All</button>
        <button onClick={() => props.setCategory("electronics")}>
          Electronics
        </button>
        <button onClick={() => props.setCategory("jewelery")}>Jewelry</button>
        <button onClick={() => props.setCategory("men's clothing")}>
          Men's Clothing
        </button>
        <button onClick={() => props.setCategory("women's clothing")}>
          Women's Clothing
        </button>
      </div>

      {props.loading ? (
        <p>Loading products...</p>
      ) : props.error ? (
        <p className="error-message">{props.error}</p>
      ) : props.filteredItems.length > 0 ? (
        <div className="product-grid">
          {props.filteredItems.map((item) => (
            <ProductCard
              key={item.id}
              name={item.title}
              price={item.price}
              category={item.category}
              image={item.image}
              rating={item.rating.rate}
              review={item.rating.count}
              description={item.description}
              handleAddToCart={props.handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <p className="noItem">No items available</p>
      )}
    </div>
  );
}

export default Shop;
