import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSellerFlags, updateFlagStatus } from "../Services/flag.api";

export default function FlagDetails() {
  const { id } = useParams();
  const [flag, setFlag] = useState(null);

  useEffect(() => {
    getSellerFlags().then(res => {
      const found = res.data.find(f => f._id === id);
      setFlag(found);
    });
  }, [id]);

  if (!flag) return <p>Loading...</p>;

  return (
    <div className="flag-details">
      <h2>{flag.title}</h2>
      <p>{flag.description}</p>
      <p><b>Status:</b> {flag.status}</p>

      <button onClick={() => updateFlagStatus(flag._id, "reviewed")}>
        Mark Reviewed
      </button>

      <button onClick={() => updateFlagStatus(flag._id, "closed")}>
        Close
      </button>
    </div>
  );
}
