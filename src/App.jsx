import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import DashBoard from "./pages/DashBoard";
import Users from "./pages/Users";
import Products from "./pages/Products";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashBoard />} />
        <Route path="users" element={<Users />} />
        <Route path="products" element={<Products />} />
      </Route>
    </Routes>
  );
}

export default App;
