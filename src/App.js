import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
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



const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={isAuthenticated() ? <Dashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/my-items"
          element={isAuthenticated() ? <ItemList /> : <Navigate to="/login" />}
        />

        <Route
          path="/add-item"
          element={isAuthenticated() ? <AddItem /> : <Navigate to="/login" />}
        />

        <Route
          path="/orders"
          element={isAuthenticated() ? <OrderList /> : <Navigate to="/login" />}
        />

        
        <Route path="/" element={<Navigate to="/login" />} />
     

<Route
  path="/edit-product/:id"
  element={isAuthenticated() ? <EditProduct /> : <Navigate to="/login" />}
/>
<Route
  path="/orders/:id"
  element={isAuthenticated() ? <OrderDetails /> : <Navigate to="/login" />}
/>

<Route path="/flags" element={<FlagsList />} />
<Route path="/flags/:id" element={<FlagDetails />} />

      </Routes>
    </Router>
  );
}

export default App;
