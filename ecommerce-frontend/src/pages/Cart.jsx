import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowRight, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import {
  clearCart,
  removeFromCart,
  updateQuantity,
} from "../redux/slices/cartSlice";
import { getProductImage } from "../utils/productImage";
import axiosInstance from "../api/axiosInstance";
import { useState } from "react";
export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const authenticated = useSelector((s) => s.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const total = items.reduce((sum, p) => sum + p.price * p.quantity, 0);
  async function checkout(e) {
    e.preventDefault();
    if (!authenticated) {
      navigate("/login?next=/cart");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await axiosInstance.post("/orders", {
        products: items.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        shippingAddress,
      });
      dispatch(clearCart());
      navigate("/orders");
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "We could not place your order. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="container section-space">
      <div className="page-intro compact-intro">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>
          Your <em>bag.</em>
        </h1>
        <p>
          {items.length
            ? `${items.length} considered ${items.length === 1 ? "choice" : "choices"}`
            : "A little room for something good."}
        </p>
      </div>
      {!items.length ? (
        <div className="empty-state">
          <p>Your bag is waiting for its first good find.</p>
          <Link className="button button-dark" to="/products">
            Explore the collection <FiArrowRight />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item._id}>
                <img
                  src={getProductImage(item)}
                  alt={item.name}
                />
                <div className="cart-item-info">
                  <p className="eyebrow">{item.category}</p>
                  <h3>{item.name}</h3>
                  <span>₹{Number(item.price).toLocaleString("en-IN")}</span>
                </div>
                <div className="quantity-control">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item._id,
                          quantity: item.quantity - 1,
                        }),
                      )
                    }
                  >
                    <FiMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    aria-label="Increase quantity"
                    disabled={item.quantity >= item.stock}
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item._id,
                          quantity: item.quantity + 1,
                        }),
                      )
                    }
                  >
                    <FiPlus />
                  </button>
                </div>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
                <button
                  className="remove-button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => dispatch(removeFromCart(item._id))}
                >
                  <FiTrash2 />
                </button>
              </article>
            ))}
            <button
              className="text-link link-button"
              onClick={() => dispatch(clearCart())}
            >
              Clear bag
            </button>
          </div>
          <aside className="order-summary">
            <p className="eyebrow">ORDER SUMMARY</p>
            <div>
              <span>Subtotal</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
            <div>
              <span>Delivery</span>
              <span>
                {total >= 1499 ? "Complimentary" : "Calculated at checkout"}
              </span>
            </div>
            <hr />
            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
            <form className="checkout-form" onSubmit={checkout}>
              <label>
                Shipping address
                <textarea
                  required
                  rows="3"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Street, city, state and PIN code"
                />
              </label>
              {error && <p className="checkout-error">{error}</p>}
              <button
                className="button button-dark full-button"
                disabled={busy}
              >
                {busy
                  ? "Placing order…"
                  : authenticated
                    ? "Place order"
                    : "Sign in to place order"}{" "}
                <FiArrowRight />
              </button>
            </form>
            <small>Secure order · Easy 7-day returns</small>
          </aside>
        </div>
      )}
    </div>
  );
}
