# 🛍️ SmartShop — React E-Commerce Web App

A modern, responsive e-commerce web application built with **React and Vite**, featuring product browsing, search and category filtering, interactive cart management, and a clean shopping experience with a warm, wood-inspired UI.

**Live Demo:** https://jdsmartshop.vercel.app/

---

## Features

- **Product Listing** — Fetches and displays products dynamically from FakeStoreAPI.
- **Search Products** — Search for products by their names.
- **Category Filtering** — Filter products by categories such as electronics, jewellery, and clothing.
- **Shopping Cart** — Add products, increase or decrease quantities, and remove items.
- **Cart Persistence** — Cart items are saved in LocalStorage and remain available after refreshing the browser.
- **Product Details** — Displays product descriptions with expandable Read More / Read Less functionality.
- **Price Calculation** — Automatically calculates subtotal, 5% tax, shipping charges, and final total.
- **Checkout** — Provides an order confirmation experience and clears the cart after checkout.
- **Responsive Design** — Optimized layouts for desktop, tablet, and mobile screens.
- **Custom Favicon** — Personalized SmartShop branding.
- **Smooth Navigation** — Includes a scroll-to-top button and a mobile Order Summary shortcut.

---

## Tech Stack

| Technology   | Purpose                                 |
| ------------ | --------------------------------------- |
| React        | Component-based UI development          |
| Vite         | Development server and build tool       |
| JavaScript   | Application logic and state management  |
| HTML5        | Application structure                   |
| CSS3         | Styling and responsive layouts          |
| FakeStoreAPI | Product data and sample catalog         |
| LocalStorage | Persistent shopping cart                |
| Git & GitHub | Version control and source code hosting |
| Vercel       | Application deployment                  |

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/joeldaniel5566-cloud/SmartShop.git
   ```

2. Navigate to the project directory:

   ```bash
   cd SmartShop
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173
   ```

---

## API Integration

SmartShop uses [FakeStoreAPI](https://fakestoreapi.com/) to fetch sample product data.

**Products Endpoint:**

```text
https://fakestoreapi.com/products
```

The application retrieves product information such as titles, prices, categories, images, ratings, and descriptions.

---

## Cart Pricing

The cart calculates the order total automatically:

- **Subtotal:** Sum of product prices multiplied by quantities
- **Tax:** 5% of the subtotal
- **Shipping:** ₹50 when the cart contains products
- **Total:** Subtotal + Tax + Shipping

---

## Project Structure

```text
SmartShop/
├── public/
│   └── favicon.png
├── src/
│   ├── assets/
│   ├── Components/
│   │   ├── Cart.jsx
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.css
│   │   └── Shop.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 🔮 Future Improvements

- Wishlist and Save for Later functionality
- User authentication and account management
- Real payment gateway integration
- Order history and tracking
- Backend integration for inventory and order management

---

## Author

**Joel Daniel**

GitHub: [joeldaniel5566-cloud](https://github.com/joeldaniel5566-cloud)

---

## Disclaimer

SmartShop is an educational and portfolio project. It uses sample product data from FakeStoreAPI and does not process real payments or create real commercial orders.

---

⭐ If you like this project, feel free to explore the repository and try the live demo!
