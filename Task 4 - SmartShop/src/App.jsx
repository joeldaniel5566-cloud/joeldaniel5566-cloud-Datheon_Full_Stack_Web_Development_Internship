import Navbar from "./Components/Navbar";
import Cart from "./Components/Cart";
import Shop from "./Components/Shop";
import "./App.css";
import { useState, useEffect } from "react";
import { ChevronsUp } from "lucide-react";

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });
  const [page, setPage] = useState("shop");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const tax = subtotal * 0.05;
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + tax + shipping;

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || item.category === category),
  );

  function handleCheckout() {
    if (cart.length === 0) return;
    setOrderPlaced(true);
    setCart([]);
  }

  function handlePageChange(newPage) {
    setPage(newPage);

    if (newPage === "shop") {
      setOrderPlaced(false);
    }
  }

  function handleAddToCart(title, category, price, image, description) {
    setOrderPlaced(false);
    const product = {
      title,
      category,
      price,
      image,
      description,
      quantity: 1,
    };
    const existingProduct = cart.find((product) => product.title === title);
    if (!existingProduct) {
      setCart((previousCart) => [...previousCart, product]);
    } else {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item.title === title
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    }
  }

  function handleIncreaseQty(title) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.title === title ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function handleDecreaseQty(title) {
    setCart((previousCart) =>
      previousCart.find((item) => item.title === title && item.quantity > 1)
        ? previousCart.map((item) =>
            item.title === title
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
        : previousCart.filter((item) => item.title !== title),
    );
  }

  function handleRemoveFromCart(title) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.title !== title),
    );
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    function handleScroll() {
      setShowScrollTop(window.scrollY > 300);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="app-container">
      <Navbar setPage={handlePageChange} totalItems={totalItems} />

      {page === "shop" ? (
        <Shop
          items={items}
          handleAddToCart={handleAddToCart}
          filteredItems={filteredItems}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          loading={loading}
          error={error}
        />
      ) : (
        <Cart
          cart={cart}
          handleIncreaseQty={handleIncreaseQty}
          handleDecreaseQty={handleDecreaseQty}
          handleRemoveFromCart={handleRemoveFromCart}
          subtotal={subtotal}
          tax={tax}
          shipping={shipping}
          total={total}
          setOrderPlaced={setOrderPlaced}
          orderPlaced={orderPlaced}
          handleCheckout={handleCheckout}
        />
      )}

      {showScrollTop && (
        <button
          className="scroll-top-btn"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ChevronsUp size={25} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}

export default App;
