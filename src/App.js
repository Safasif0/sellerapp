import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Signup from "./components/signup";
import Dashboard from "./components/Dashboard";
import ItemList from "./components/ItemList";
import OrderList from "./components/OrderList";
import AddItem from "./components/AddItem";
import EditProduct from "./components/EditProduct";
import OrderDetails from "./components/OrderDetails";
import FlagsList from "./components/FlagsList";
import FlagDetails from "./components/FlagDetails";
import SellerReviews from "./components/SellerReviews"; // ✅ FIX 1: import

const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={isAuthenticated() ? <Dashboard /> : <Navigate to="/login" />}
        />

        {/* Products */}
        <Route
          path="/my-items"
          element={isAuthenticated() ? <ItemList /> : <Navigate to="/login" />}
        />

        <Route
          path="/add-item"
          element={isAuthenticated() ? <AddItem /> : <Navigate to="/login" />}
        />

        <Route
          path="/edit-product/:id"
          element={isAuthenticated() ? <EditProduct /> : <Navigate to="/login" />}
        />

        {/* Orders */}
        <Route
          path="/orders"
          element={isAuthenticated() ? <OrderList /> : <Navigate to="/login" />}
        />

        <Route
          path="/orders/:id"
          element={isAuthenticated() ? <OrderDetails /> : <Navigate to="/login" />}
        />

        {/* Seller Reviews ✅ FIX 2: protected */}
        <Route
          path="/seller/reviews"
          element={isAuthenticated() ? <SellerReviews /> : <Navigate to="/login" />}
        />

        {/* Flags */}
        <Route
          path="/flags"
          element={isAuthenticated() ? <FlagsList /> : <Navigate to="/login" />}
        />

        <Route
          path="/flags/:id"
          element={isAuthenticated() ? <FlagDetails /> : <Navigate to="/login" />}
        />

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
