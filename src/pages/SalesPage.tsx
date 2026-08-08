import "./SalesPage.css";
import Products from "../data/products";
import Header1 from "../components/ui/header-1";
import Footer4Col from "../components/ui/footer-4col";
import { useCart } from "../context/CartContext";

export default function SalesPage() {
  const { addToCart } = useCart();
  return (
    <div className="sales-page">
      <Header1 />
      <main className="sales-container">
        <h1 className="sales-title">Sales Portal</h1>

        <p className="sales-subtitle">
          Explore our exclusive collection of products.
        </p>

        <div className="products-grid">
          {Products.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />

              <div className="product-content">
                <h2 className="product-name">{product.name}</h2>

                <p className="product-price">₹{product.price}</p>

                <button className="add-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer4Col />
    </div>
  );
}
