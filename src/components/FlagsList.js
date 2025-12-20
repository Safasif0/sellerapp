import { useEffect, useState } from "react";
import {
  getSellerFlags,
  updateFlagStatus,
  deleteProduct,
} from "../Services/flag.api";
import "./FlagsList.css";

export default function FlagsList() {
  const [flags, setFlags] = useState([]);

  const loadFlags = async () => {
    const res = await getSellerFlags();
    setFlags(res.data);
  };

  useEffect(() => {
    loadFlags();
  }, []);

  const changeStatus = async (id, status) => {
    await updateFlagStatus(id, status);
    loadFlags();
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Delete this product?")) return;
    await deleteProduct(productId);
    loadFlags();
  };

  return (
    <div className="flags-page">
      <h2>🚩 Flags</h2>

      {flags.map((flag) => (
        <div className="flag-card" key={flag._id}>
          <div className="flag-header">
            <h3>{flag.title}</h3>
            <span className={`status ${flag.status}`}>
              {flag.status}
            </span>
          </div>

          <p>{flag.description}</p>

          {flag.product && (
            <p><b>Product:</b> {flag.product.title}</p>
          )}

          <div className="actions">
            <button
              className="review"
              onClick={() => changeStatus(flag._id, "reviewed")}
            >
              Accept
            </button>

            <button
              className="reject"
              onClick={() => changeStatus(flag._id, "rejected")}
            >
              Reject
            </button>

            {flag.product && (
              <button
                className="danger"
                onClick={() => handleDeleteProduct(flag.product._id)}
              >
                Delete Product
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
