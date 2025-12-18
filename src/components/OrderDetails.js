import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderById, updateOrderStatus } from "../Services/Order.api";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    getOrderById(id).then((res) => {
      setOrder(res.data);
      setStatus(res.data.status);
    });
  }, [id]);

  const handleUpdate = async () => {
    const res = await updateOrderStatus(id, status);
    setOrder(res.data);
    alert("Status updated ✅");
  };

  if (!order) return <p>Loading...</p>;

  return (
    <div className="order-details">
      <h2>Order Details</h2>

      <p><b>Customer:</b> {order.customer?.name}</p>
      <p><b>Total:</b> {order.total} EGP</p>

      <h3>Items</h3>
      {order.items.map((i, idx) => (
        <p key={idx}>
          {i.title} × {i.quantity} — {i.price} EGP
        </p>
      ))}

      <h3>Status</h3>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
      </select>

      <button onClick={handleUpdate}>Update Status</button>
    </div>
  );
}
