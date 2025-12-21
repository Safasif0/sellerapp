import { useEffect, useState } from "react";
import { getSellerReviews } from "../Services/item.api";
import "./SellerReviews.css";

export default function SellerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSellerReviews()
      .then((res) => setReviews(res.data || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="seller-reviews-page">
      <h2>⭐ Seller Reviews</h2>

      {reviews.length === 0 ? (
        <p className="no-reviews">No reviews yet</p>
      ) : (
        reviews.map((r, i) => (
          <div className="review-card" key={i}>
            <h3 className="product-title">
              {r.product?.title || "Product"}
            </h3>

            <div className="rating">
              ⭐ {r.rating} / 5
            </div>

            <div className="buyer">
              By: <strong>{r.buyer?.name || "Anonymous"}</strong>
            </div>

            <p className="comment">{r.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}
