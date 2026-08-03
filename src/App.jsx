import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";   // <-- correct path
import Register from "./pages/Register";
import MainPage from "./pages/MainPage";
import ProductDetails from "./pages/ProductDetails";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;