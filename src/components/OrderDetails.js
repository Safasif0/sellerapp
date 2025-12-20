import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./OrdersDetails.css";

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:4000/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setOrder(res.data))
      .catch(console.error);
  }, [id]);

  if (!order) return <p>Loading...</p>;

  const submitReview = async () => {
    await axios.put(
      `http://localhost:4000/orders/${order._id}/review`,
      { rating, comment },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    alert("Review submitted ✅");
    window.location.reload();
  };

  return (
    <div className="order-details-page">
      <button onClick={() => navigate(-1)}>← Back</button>

      <h2>Order Details</h2>

      <p>
        Status: <strong>{order.status}</strong>
      </p>
      <p>Total: {order.totalPrice} EGP</p>

      <h3>Items</h3>
      {order.items.map((item, i) => (
        <div key={i}>
          {item.title} × {item.qty}
        </div>
      ))}

    
    </div>
  );
}
