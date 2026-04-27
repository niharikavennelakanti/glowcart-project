import "./App.css";
import { useState, useEffect } from "react";

import beanie from "./images/banie.webp";
import blender from "./images/beauty blender.jpeg";
import brush from "./images/brush set.webp";
import cap from "./images/cap.jpeg";
import cardigan from "./images/cardigan.jpeg";
import cargo from "./images/cargo.jpeg";
import charm from "./images/charm set.webp";
import claw from "./images/claw clip.jpeg";
import crop from "./images/crop top.jpeg";
import denim from "./images/denim jacket.jpeg";
import facewash from "./images/face wash.jpeg";
import floral from "./images/floral skirt.jpeg";
import handcream from "./images/handcream.webp";
import hoodie from "./images/hoodie.webp";
import hoops from "./images/hoops.webp";
import laptop from "./images/laptop sleeve.webp";
import lipgloss from "./images/lip gloss.jpeg";
import lipset from "./images/lip set.webp";
import mirror from "./images/mirror.jpeg";
import mist from "./images/mist.webp";
import moisturizer from "./images/moisturizer.webp";
import nail from "./images/nail polish.jpeg";
import heels from "./images/nude heels.jpeg";
import tee from "./images/oversized tee.jpeg";
import party from "./images/party dress.webp";
import necklace from "./images/pearl necklace.jpeg";
import watch from "./images/pearlwatch.jpeg";
import perfume from "./images/perfume.webp";
import phonecase from "./images/phone case.jpeg";
import rings from "./images/rings set.jpeg";
import satin from "./images/satin shirt.jpeg";
import serum from "./images/serum.webp";
import skincare from "./images/skincare set.jpeg";
import sneakers from "./images/sneakers.webp";
import socks from "./images/socks.webp";
import pants from "./images/staright pants.jpeg";
import summerdress from "./images/summer dress.jpeg";
import sunscreen from "./images/suncreen.jpeg";
import tote from "./images/tote.jpeg";
import travel from "./images/travel pouch.jpeg";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "", email: "" });
  const [loginData, setLoginData] = useState({ name: "", email: "" });

  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [customer, setCustomer] = useState({
    name: "",
    address: "",
    phone: "",
    payment: "COD"
  });

  const [showPopup, setShowPopup] = useState(false);

  const [activeRegion, setActiveRegion] = useState("Mumbai");
  const [dbStatus, setDbStatus] = useState("Healthy");
  const [ordersServed, setOrdersServed] = useState(154);
  const [failMsg, setFailMsg] = useState("");

  const products = [
    { name:"Beanie", price:699, img:beanie, category:"Fashion" },
    { name:"Beauty Blender", price:499, img:blender, category:"Beauty" },
    { name:"Brush Set", price:999, img:brush, category:"Beauty" },
    { name:"Cap", price:799, img:cap, category:"Fashion" },
    { name:"Cardigan", price:1499, img:cardigan, category:"Fashion" },
    { name:"Cargo Pants", price:1599, img:cargo, category:"Fashion" },
    { name:"Charm Set", price:699, img:charm, category:"Accessories" },
    { name:"Claw Clip", price:299, img:claw, category:"Accessories" },
    { name:"Crop Top", price:899, img:crop, category:"Fashion" },
    { name:"Denim Jacket", price:1899, img:denim, category:"Fashion" },
    { name:"Face Wash", price:499, img:facewash, category:"Beauty" },
    { name:"Floral Skirt", price:1299, img:floral, category:"Fashion" },
    { name:"Hand Cream", price:399, img:handcream, category:"Beauty" },
    { name:"Blush Hoodie", price:1299, img:hoodie, category:"Fashion" },
    { name:"Gold Hoops", price:699, img:hoops, category:"Accessories" },
    { name:"Laptop Sleeve", price:999, img:laptop, category:"Accessories" },
    { name:"Lip Gloss", price:599, img:lipgloss, category:"Beauty" },
    { name:"Lip Tint Set", price:799, img:lipset, category:"Beauty" },
    { name:"Mirror", price:699, img:mirror, category:"Accessories" },
    { name:"Body Mist", price:599, img:mist, category:"Beauty" },
    { name:"Moisturizer", price:799, img:moisturizer, category:"Beauty" },
    { name:"Nail Polish", price:499, img:nail, category:"Beauty" },
    { name:"Nude Heels", price:2299, img:heels, category:"Fashion" },
    { name:"Oversized Tee", price:899, img:tee, category:"Fashion" },
    { name:"Party Dress", price:2399, img:party, category:"Fashion" },
    { name:"Pearl Necklace", price:899, img:necklace, category:"Accessories" },
    { name:"Pearl Watch", price:2499, img:watch, category:"Accessories" },
    { name:"Perfume", price:1199, img:perfume, category:"Beauty" },
    { name:"Phone Case", price:499, img:phonecase, category:"Accessories" },
    { name:"Ring Set", price:699, img:rings, category:"Accessories" },
    { name:"Satin Shirt", price:1399, img:satin, category:"Fashion" },
    { name:"Serum", price:999, img:serum, category:"Beauty" },
    { name:"Skincare Set", price:1599, img:skincare, category:"Beauty" },
    { name:"Pastel Sneakers", price:1999, img:sneakers, category:"Fashion" },
    { name:"Cute Socks", price:299, img:socks, category:"Fashion" },
    { name:"Straight Pants", price:1499, img:pants, category:"Fashion" },
    { name:"Summer Dress", price:1799, img:summerdress, category:"Fashion" },
    { name:"Sunscreen", price:599, img:sunscreen, category:"Beauty" },
    { name:"Mini Tote Bag", price:1499, img:tote, category:"Accessories" },
    { name:"Travel Pouch", price:699, img:travel, category:"Accessories" }
  ];

  const filteredProducts = products.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || item.category === filter;
    return matchSearch && matchFilter;
  });

  const loginUser = () => {
    if (!loginData.name || !loginData.email) {
      alert("Fill all fields babe 💖");
      return;
    }
    setUser(loginData);
    setIsLoggedIn(true);
  };

  const logoutUser = () => {
    setIsLoggedIn(false);
    setUser({ name: "", email: "" });
  };

  const addToCart = (product) => {
    const found = cart.find((item) => item.name === product.name);

    if (found) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (name) => {
    setCart(
      cart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (name) => {
    setCart(
      cart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.find((item) => item.name === product.name);

    if (exists) {
      setWishlist(wishlist.filter((item) => item.name !== product.name));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const grandTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const simulateFailover = () => {
    setActiveRegion("Singapore");
    setDbStatus("Failover Successful ✅");
    setFailMsg("Traffic shifted to Singapore successfully.");
  };

  const placeOrder = () => {
    const newOrder = {
      id: "ORD" + Math.floor(Math.random() * 100000),
      amount: grandTotal,
      payment: customer.payment,
      date: new Date().toLocaleString(),
      items: [...cart]
    };

    setOrders([newOrder, ...orders]);
    setCart([]);
    setOrdersServed(ordersServed + 1);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
      setPage("invoice");
    }, 2000);
  };

  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>GlowCart ✨</h1>
          <h2>Login babe 💖</h2>

          <input
            placeholder="Your Name"
            onChange={(e) =>
              setLoginData({ ...loginData, name: e.target.value })
            }
          />

          <input
            placeholder="Your Email"
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
          />

          <button onClick={loginUser}>Enter Store ✨</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <h2 onClick={() => setPage("home")}>GlowCart ✨</h2>

        <div>
          <button>Hi {user.name} 💖</button>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("shop")}>Shop</button>
          <button onClick={() => setPage("wishlist")}>Wishlist ({wishlist.length})</button>
          <button onClick={() => setPage("cart")}>Cart ({totalItems})</button>
          <button onClick={() => setPage("orders")}>Orders</button>
          <button onClick={() => setPage("admin")}>Admin</button>
          <button onClick={logoutUser}>Logout</button>
        </div>
      </nav>

      {showPopup && (
        <div className="popup">
          <div className="popup-box">
            <h1>💳 Payment Successful</h1>
            <p>Your order has been placed 🎉</p>
          </div>
        </div>
      )}

      {(page === "home" || page === "shop") && (
        <>
          <section className="dashboard">
            <h2>Cloud Dashboard ☁️</h2>
            <div className="dash-grid">
              <div className="dash-box"><h4>Region</h4><p>{activeRegion}</p></div>
              <div className="dash-box"><h4>Status</h4><p>{dbStatus}</p></div>
              <div className="dash-box"><h4>Orders</h4><p>{ordersServed}</p></div>
            </div>

            <button className="fail-btn" onClick={simulateFailover}>
              Simulate Failure
            </button>

            <p>{failMsg}</p>
          </section>

          <h1 className="title">Trending Collection 💖</h1>

          <section className="products">
            {filteredProducts.map((item, index) => (
              <div className="card" key={index}>
                <img src={item.img} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button onClick={() => addToCart(item)}>Add to Cart</button>

                <button
                  style={{ marginTop: "10px" }}
                  onClick={() => toggleWishlist(item)}
                >
                  ❤️ Wishlist
                </button>
              </div>
            ))}
          </section>
        </>
      )}

      {page === "wishlist" && (
        <div className="orders-page">
          <h1>My Wishlist ❤️</h1>

          {wishlist.length === 0 ? (
            <p>Your wishlist is empty babe 💔</p>
          ) : (
            wishlist.map((item, index) => (
              <div className="cart-card" key={index}>
                <img src={item.img} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <button onClick={() => addToCart(item)}>
                    Add to Cart 🛒
                  </button>

                  <button
                    style={{ marginTop: "10px" }}
                    onClick={() => toggleWishlist(item)}
                  >
                    Remove ❌
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {page === "cart" && (
        <div className="cart-page">
          <h1>Your Cart 🛒</h1>

          {cart.length === 0 ? (
            <p>Your cart is empty babe 💔</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div className="cart-card" key={index}>
                  <img src={item.img} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>

                    <div className="qty-box">
                      <button onClick={() => decreaseQty(item.name)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.name)}>+</button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="grand-total">
                Grand Total: ₹{grandTotal}
              </div>

              <button
                className="checkout-btn"
                onClick={() => setPage("checkout")}
              >
                Proceed to Checkout 💳
              </button>
            </>
          )}
        </div>
      )}

      {page === "checkout" && (
        <div className="checkout-page">
          <h1>Checkout 💳</h1>

          <input
            placeholder="Full Name"
            onChange={(e) =>
              setCustomer({ ...customer, name: e.target.value })
            }
          />

          <input
            placeholder="Address"
            onChange={(e) =>
              setCustomer({ ...customer, address: e.target.value })
            }
          />

          <input
            placeholder="Phone Number"
            onChange={(e) =>
              setCustomer({ ...customer, phone: e.target.value })
            }
          />

          <select
            onChange={(e) =>
              setCustomer({ ...customer, payment: e.target.value })
            }
          >
            <option>COD</option>
            <option>UPI</option>
            <option>Card</option>
          </select>

          <button className="place-btn" onClick={placeOrder}>
            Pay Now 💖
          </button>
        </div>
      )}

      {page === "invoice" && (
        <div className="orders-page">
          <h1>Invoice 🧾</h1>
          {orders.length > 0 && (
            <div className="order-card">
              <h2>{orders[0].id}</h2>
              <p>Name: {customer.name}</p>
              <p>Amount: ₹{orders[0].amount}</p>
              <p>Payment: {orders[0].payment}</p>
              <p>Date: {orders[0].date}</p>
            </div>
          )}
        </div>
      )}

      {page === "orders" && (
        <div className="orders-page">
          <h1>My Orders 📦</h1>

          {orders.length === 0 ? (
            <p>No orders yet babe 💔</p>
          ) : (
            orders.map((order, index) => (
              <div className="order-card" key={index}>
                <h2>{order.id}</h2>
                <p>Date: {order.date}</p>
                <p>Amount: ₹{order.amount}</p>
                <p>Payment: {order.payment}</p>
              </div>
            ))
          )}
        </div>
      )}

      {page === "admin" && (
        <div className="orders-page">
          <h1>Admin Panel 👑</h1>

          <div className="dash-grid">
            <div className="dash-box"><h4>Total Users</h4><p>1</p></div>
            <div className="dash-box"><h4>Total Orders</h4><p>{orders.length}</p></div>
            <div className="dash-box"><h4>Revenue</h4><p>₹{orders.reduce((sum, o) => sum + o.amount, 0)}</p></div>
            <div className="dash-box"><h4>Products</h4><p>{products.length}</p></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;