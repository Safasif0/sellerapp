import { useEffect, useState } from "react";
import { getFlags } from "../Services/flag.api";
import { Link } from "react-router-dom";

export default function FlagsList() {
  const [flags, setFlags] = useState([]);

  useEffect(() => {
    getFlags()
      .then((res) => setFlags(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>Flags</h2>

      {flags.map((flag) => (
        <Link key={flag._id} to={`/flags/${flag._id}`}>
          <div>
            <p>Reason: {flag.reason}</p>
            <p>Status: {flag.status}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
