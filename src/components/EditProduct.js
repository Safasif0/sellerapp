import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById, updateItemWithImage } from "../Services/item.api";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getProductById(id);
        const p = res.data;
        setTitle(p.title || "");
        setPrice(p.price || "");
        setDescription(p.description || "");
        setPreview(p.image || "");
      } catch (e) {
        setError("Failed to load product");
      }
    };
    load();
  }, [id]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setImage(file || null);
    if (file) setPreview(URL.createObjectURL(file));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("description", description);
    if (image) formData.append("image", image);

    await updateItemWithImage(id, formData);

    alert("Product updated successfully ✅");
    navigate("/my-items");
  } catch (err) {
    setError(err.response?.data?.message || "Update failed");
  }
};

  return (
    <div className="add-item-page">
      <div className="add-item-container">
        <h2>Edit Product</h2>

        {error && <p className="form-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder="Price" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />

          <label className="image-label">Product Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />

          {preview && <img src={preview} alt="preview" className="image-preview" />}

          <button type="submit">Save</button>
        </form>
      </div>
    </div>
  );
}
