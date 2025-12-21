import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./OrdersDetails.css";

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    axios
      .get(`https://backend-production-8943.up.railway.app/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setOrder(res.data);
        setStatus(res.data.status);
      })
      .catch(console.error);
  }, [id]);

  if (!order) return <p>Loading...</p>;

  const updateStatus = async () => {
    await axios.put(
      `https://backend-production-8943.up.railway.app/orders/${order._id}/status`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    alert("Status updated ✅");
  };

  return (
    <div className="order-details-page">
      <button onClick={() => navigate(-1)}>← Back</button>

      <h2>Order Details (Seller)</h2>

      {/* 🧍 Buyer Info */}
      <div className="buyer-box">
        <h3>Buyer Info</h3>
        <p><strong>Name:</strong> {order.buyer?.name}</p>
        <p><strong>Phone:</strong> {order.buyer?.phone}</p>
        <p><strong>Address:</strong> {order.buyer?.address}</p>
        <p><strong>City:</strong> {order.buyer?.city}</p>
        <p><strong>Email:</strong> {order.buyerUser?.email}</p>
      </div>

      {/* 📦 Items */}
      <h3>Items</h3>
      {order.items.map((item, i) => (
        <div key={i} className="order-item">
          {item.title} × {item.qty} — {item.price} EGP
        </div>
      ))}

      {/* 🔄 Update Status */}
      <div className="status-box">
        <h3>Order Status</h3>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
        </select>

        <button onClick={updateStatus}>Update Status</button>
      </div>
    </div>
  );
}
