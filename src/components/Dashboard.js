import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">
      <h2 className="dashboard-title">Seller Dashboard</h2>

      <div className="dashboard-cards">
        <div
          className="dashboard-card"
          onClick={() => navigate("/my-items")}
        >
          📦 My Items
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/add-item")}
        >
          ➕ Add Item
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/orders")}
        >
          🧾 Orders
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/seller/reviews")}
        >
          ⭐ Reviews
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/flags")}
        >
          🚩 Flags
        </div>
      </div>
    </div>
  );
}
