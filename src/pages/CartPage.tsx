import "./CartPage.css";
import Header1 from "../components/ui/header-1";
import Footer4Col from "../components/ui/footer-4col";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, increaseQuantity, decreaseQuantity } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div>
      <Header1 />
      <main className="cart-container">
        <h1 className="cart-title">Your Cart</h1>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty.</h2>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-image"
                  />
                  <div className="cart-details">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>
                    <div className="quantity-controls">
                      <button
                        className="quantity-btn"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        −
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <p>Total: ₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <button
                type="button"
                className="checkout-btn"
                onClick={() => alert("Items ordered")}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer4Col />
    </div>
  );
}
