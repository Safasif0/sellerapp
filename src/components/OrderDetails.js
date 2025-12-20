import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrderById, updateOrderStatus } from "../Services/Order.api";
import "./OrdersDetails.css";

const BASE_URL = "http://localhost:4000";

const imgUrl = (img) => {
  if (!img) return "";
  if (Array.isArray(img)) img = img[0];
  if (img?.startsWith("http")) return img;
  return `${BASE_URL}/${img}`;
};

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    getOrderById(id).then((res) => {
      setOrder(res.data);
      setStatus(res.data.status);
    });
  }, [id]);

  if (!order) return <p>Loading...</p>;

  return (
    <div className="order-details-page">
      <button onClick={() => navigate(-1)}>← Back</button>

      <h2>Order Details</h2>

      {/* ✅ STATUS */}
      <p>
        Status: <strong>{order.status}</strong>
      </p>

      <p>Total: {order.totalPrice} EGP</p>

      {/* ✅ BUYER INFO */}
      <h3>Buyer</h3>
      <p>{order.buyer?.name}</p>
      <p>{order.buyer?.phone}</p>
      <p>{order.buyer?.address}</p>

      {/* ✅ ITEMS */}
      <h3>Items</h3>

      {order.items?.length === 0 && <p>No items</p>}

      {order.items?.map((item, i) => (
        <div key={i} className="order-item">
          <img
            src={imgUrl(item.product?.image)}
            alt=""
            width="80"
          />
          <div>
            <p>{item.title}</p>
            <p>Qty: {item.qty}</p>
            <p>Price: {item.price} EGP</p>
          </div>
        </div>
      ))}

      {/* ✅ UPDATE STATUS */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
      </select>

      <button
        onClick={async () => {
          const res = await updateOrderStatus(order._id, status);
          setOrder(res.data);
          alert("Status Updated ✅");
        }}
      >
        Update Status
      </button>
    </div>
  );
}
