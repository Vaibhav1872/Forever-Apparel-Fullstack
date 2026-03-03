import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleProceedToCheckout = () => {
    // 1. Close the sidebar first
    setIsCartOpen(false);

    // 2. Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
      alert("Please login to proceed with your address details!");
      navigate('/login');
    } else {
      // 3. Navigate to the new separate checkout page
      navigate('/checkout');
    }
  };

  return (
    <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Your Bag</h2>
        <button onClick={() => setIsCartOpen(false)} className="close-btn">✕</button>
      </div>

      <div className="cart-items">
        {cart.length === 0 ? (
          <div className="empty-cart-msg">
            <p>Your bag is empty.</p>
          </div>
        ) : (
          cart.map(item => (
            <div key={item.productId} className="cart-item">
              <img src={item.imageUrl} alt={item.name} />
              <div className="item-details">
                <h4>{item.name}</h4>
                <p>{item.quantity} x ₹{item.price}</p>
                <button 
                  onClick={() => removeFromCart(item.productId)} 
                  className="remove-item-btn"
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="cart-footer">
          <div className="total-container">
            <h3>Total:</h3>
            <h3>₹{cartTotal}</h3>
          </div>
          {/* Now redirects to the dedicated address page */}
          <button onClick={handleProceedToCheckout} className="checkout-btn">
            PROCEED TO CHECKOUT
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;