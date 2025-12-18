import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupSeller } from "../Services/auth.api";
import "./signup.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signupSeller({
        name,
        email,
        password,
        role: "seller",
      });

      // بعد التسجيل يرجع لصفحة اللوجين
      navigate("/login");
    } catch (err) {
      setError("Signup failed, please try again");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <h2>Seller Signup</h2>

        {error && <p className="signup-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign Up</button>
        </form>

        <div className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </div>
      </div>
    </div>
  );
}
