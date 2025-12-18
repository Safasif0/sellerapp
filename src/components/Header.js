import "./Header.css";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left">
        <img
          src="\logo page.jpg"
          alt="Logo"
          className="header-logo"
        />
        <h2>TECH HUB SELLER </h2>
      </div>
      <button onClick={() => navigate(-1)}>⬅ Back</button>
    </header>
  );
}
