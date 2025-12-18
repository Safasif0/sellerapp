import { useEffect, useState } from "react";
import { getMyOrders } from "../Services/Order.api";
import { useNavigate } from "react-router-dom";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getMyOrders();
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div className="orders-page">
      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((o) => (
          <div
            key={o._id}
            className="order-card"
            onClick={() => navigate(`/orders/${o._id}`)}
          >
            <p><b>Product:</b> {o.product?.title}</p>
            <p><b>Buyer:</b> {o.buyer?.name}</p>
            <p><b>Total:</b> {o.total} EGP</p>
            <p><b>Status:</b> {o.status}</p>
          </div>
        ))
      )}
    </div>
  );
}
