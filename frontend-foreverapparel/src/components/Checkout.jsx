import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, setCart } = useCart();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.username || '',
    phone: user?.phone || '',
    houseNo: user?.houseNo || '',
    city: user?.city || '',
    state: user?.state || '',
    pincode: user?.pincode || ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; 
    setIsSubmitting(true);

    const orderData = {
      userId: user.userId,
      totalAmount: cartTotal,
      status: 'SUCCESS',
      fullName: formData.fullName,
      phone: formData.phone,
      houseNo: formData.houseNo,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      // Pass the items to be saved in order_items table
      items: cart.map(item => ({
        productName: item.name,
        productImage: item.imageUrl,
        price: item.price,
        quantity: item.quantity
      }))
    };

    try {
      const orderRes = await axios.post('http://localhost:8080/api/orders/place', orderData);
      const userUpdateRes = await axios.put(`http://localhost:8080/api/auth/update/${user.userId}`, {
        ...user,
        ...formData,
        username: formData.fullName
      });

      if (orderRes.data) {
        localStorage.setItem('user', JSON.stringify(userUpdateRes.data));
        setCart([]); 
        alert("Order Placed Successfully! 🛍️");
        navigate('/profile'); 
      }
    } catch (err) {
      console.error("Checkout Error:", err.response?.data || err.message);
      alert("Checkout encountered an error. Please check your Profile.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-page">
      <h2>Shipping & Review</h2>
      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="address-section">
          <h3>Shipping Address</h3>
          <div className="input-row">
            <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} required onChange={handleInputChange} />
            <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} required onChange={handleInputChange} />
          </div>
          <input type="text" name="houseNo" placeholder="House No / Street / Area" value={formData.houseNo} required onChange={handleInputChange} />
          <div className="input-row">
            <input type="text" name="city" placeholder="City" value={formData.city} required onChange={handleInputChange} />
            <input type="text" name="state" placeholder="State" value={formData.state} required onChange={handleInputChange} />
            <input type="text" name="pincode" placeholder="Pincode" value={formData.pincode} required onChange={handleInputChange} />
          </div>
        </div>
        
        <div className="order-summary">
          <h3>Order Summary</h3>
          {/* Display cart items with images */}
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.productId} className="summary-item">
                <img src={item.imageUrl} alt={item.name} className="summary-img" />
                <div className="summary-details">
                  <p>{item.name} (x{item.quantity})</p>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              </div>
            ))}
          </div>
          <hr />
          <p>Total Items: <span>{cart.length}</span></p>
          <h4>Amount to Pay: <span>₹{cartTotal}</span></h4>
          <button type="submit" disabled={isSubmitting} className="proceed-btn">
            {isSubmitting ? "PROCESSING..." : "CONFIRM & PAY"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;