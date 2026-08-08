import "./App.css";
// import Globe3D from "./components/Hero"; //Pascal casing should be followed.
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SalesPage from "./pages/SalesPage";
import CartPage from "./pages/CartPage";
import Hero from "./components/Hero";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/hero" element={<Hero />} />
      <Route path="/explore" element={<SalesPage />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
    //<Globe3D /> //Pascal casing should be followed.
  );
}

export default App;
{
  /*"app" should be capitalized to "App" to match the import statement. */
}
