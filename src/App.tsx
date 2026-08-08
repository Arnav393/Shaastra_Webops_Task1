import "./App.css";
// import Globe3D from "./components/Hero"; //Pascal casing should be followed.
import { Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import SalesPage from "./pages/SalesPage";
import CartPage from "./pages/CartPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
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
