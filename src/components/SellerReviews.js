import { useEffect, useState } from "react";
import { getSellerReviews } from "../Services/item.api";
import "./SellerReviews.css";

export default function SellerReviews() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSellerReviews()
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading">Loading...</div>;

  return (
    <div className="seller-reviews-page">
      <h2>⭐ Product Reviews</h2>

      {products.length === 0 ? (
        <p>No reviews yet</p>
      ) : (
        products.map((p) => (
          <div className="product-review-card" key={p.productId}>
            <h3>{p.title}</h3>
            <p>
              ⭐ {p.averageRating.toFixed(1)} / 5 ({p.numReviews} reviews)
            </p>

            {p.reviews.length === 0 ? (
              <p>No reviews</p>
            ) : (
              p.reviews.map((r, i) => (
                <div className="review-item" key={i}>
                  <strong>{r.buyerName}</strong>
                  <span> — ⭐ {r.rating}</span>
                  <p>{r.comment}</p>
                </div>
              ))
            )}
          </div>
        ))
      )}
    </div>
  );
}
