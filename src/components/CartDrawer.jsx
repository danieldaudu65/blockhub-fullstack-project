import { Link } from "react-router";
import { formatPrice } from "../data/products.js";
import "./CartDrawer.css";

function CartDrawer({ open, cart, onClose, onChangeQty, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      {/* Dark background behind the drawer; clicking it closes the cart */}
      <div className={open ? "cart-overlay show" : "cart-overlay"} onClick={onClose} />

      <aside className={open ? "cart-drawer open" : "cart-drawer"}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <span>🛒</span>
            <p>Your cart is empty</p>
            <Link to="/shop" className="btn" onClick={onClose}>Start shopping</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <span className="cart-item-icon" style={{ background: item.color }}>
                    {item.icon}
                  </span>
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>{formatPrice(item.price)}</p>
                    <div className="qty">
                      <button onClick={() => onChangeQty(item.id, -1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => onChangeQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove" onClick={() => onRemove(item.id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button className="btn checkout-btn">Checkout</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

export default CartDrawer;
