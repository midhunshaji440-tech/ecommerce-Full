import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiPackage } from "react-icons/fi";
import axiosInstance from "../api/axiosInstance";
export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    axiosInstance
      .get("/orders/my-orders")
      .then((r) => setOrders(r.data.orders || []))
      .catch((e) =>
        setError(
          e.response?.data?.message ||
            "Unable to retrieve your orders. Please sign in again.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="container section-space">
      <div className="page-intro compact-intro">
        <p className="eyebrow">YOUR SEREIN ACCOUNT</p>
        <h1>
          Order <em>history.</em>
        </h1>
        <p>Every good thing, all in one place.</p>
      </div>
      {loading ? (
        <div className="loading-state">Finding your orders…</div>
      ) : error ? (
        <div className="alert alert-warning">{error}</div>
      ) : orders.length ? (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-topline">
                <div>
                  <p className="eyebrow">ORDER PLACED</p>
                  <strong>
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </strong>
                </div>
                <span className={`status-pill status-${order.status}`}>
                  {order.status}
                </span>
                <strong>
                  ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                </strong>
              </div>
              <div className="order-products">
                {order.products?.map((item, i) => (
                  <div key={item._id || i}>
                    <FiPackage />
                    <span>
                      {item.product?.name || "Product"} × {item.quantity}
                    </span>
                    <span>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
              <p className="order-address">
                Delivering to: {order.shippingAddress}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <FiPackage />
          <h3>No orders yet</h3>
          <p>Your next favourite thing might be just around the corner.</p>
          <Link to="/products" className="text-link">
            Explore the collection <FiArrowUpRight />
          </Link>
        </div>
      )}
    </div>
  );
}
