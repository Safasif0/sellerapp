import { useEffect, useState } from "react";
import { getSellerOrders } from "../Services/Order.api";
import { useNavigate } from "react-router-dom";
import "./OrderList.css";

const BASE_URL = "https://backend-production-8943.up.railway.app";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const imgUrl = (img) => {
    if (!img) return "";

    if (Array.isArray(img)) img = img[0];
    if (typeof img === "object") img = img.url || "";
    if (typeof img !== "string") return "";

    if (img.startsWith("http")) return img;
    if (img.startsWith("/")) return `${BASE_URL}${img}`;
    return `${BASE_URL}/${img}`;
  };

  useEffect(() => {
    getSellerOrders()
      .then((res) => setOrders(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading">Loading...</div>;

  return (
    <div className="orders-page">
      <h2>📦 Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div className="orders-grid">
          {orders.map((o) =>
            o.items.map((item, idx) => (
              <div className="order-card" key={idx}>
                <img
                  src={imgUrl(item.product?.image)}
                  alt={item.product?.title}
                />

                <h4>{item.product?.title}</h4>
                <p>Qty: {item.qty}</p>
                <p>Price: {item.price} EGP</p>

                <span className={`status ${o.status}`}>
                  {o.status}
                </span>

                {/* 👇 زرار التفاصيل */}
                <button
                  className="details-btn"
                  onClick={() => navigate(`/orders/${o._id}`)}
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
