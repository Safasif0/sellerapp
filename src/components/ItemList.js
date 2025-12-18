import { useEffect, useState } from "react";
import { getMyItems, deleteItem } from "../Services/item.api";
import { Link, useNavigate } from "react-router-dom";
import "./ItemList.css";

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchItems = async () => {
    try {
      const res = await getMyItems();
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (e, id) => {
    e.preventDefault(); // يمنع فتح details
    e.stopPropagation();

    const ok = window.confirm("Are you sure you want to delete this item?");
    if (!ok) return;

    try {
      await deleteItem(id);
      // ✅ تحديث سريع من غير ريفريش
      setItems((prev) => prev.filter((x) => x._id !== id));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  const handleEdit = (e, id) => {
    e.preventDefault(); // يمنع فتح details
    e.stopPropagation();
    navigate(`/edit-product/${id}`);
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div className="item-list-page">
      <h2 className="item-list-title">My Items</h2>

      {items.length === 0 ? (
        <p style={{ textAlign: "center" }}>No items added yet</p>
      ) : (
        <div className="item-grid">
          {items.map((item) => (
            <Link key={item._id} to={`/product/${item._id}`} className="item-link">
              <div className="item-card">
                <img src={item.image} alt={item.title} />

                <div className="item-info">
                  <h3>{item.title}</h3>
                  <p className="price">{item.price} EGP</p>

                  <div className="item-actions">
                    <button
                      className="edit-btn"
                      onClick={(e) => handleEdit(e, item._id)}
                      type="button"
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={(e) => handleDelete(e, item._id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
