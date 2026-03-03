import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [orders, setOrders] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
    houseNo: user?.houseNo || '',
    city: user?.city || '',
    state: user?.state || '',
    pincode: user?.pincode || ''
  });

  useEffect(() => {
    if (user) {
      axios.get(`http://localhost:8080/api/orders/user/${user.userId}`)
        .then(res => setOrders(res.data))
        .catch(err => console.error("Order fetch error", err));
    }
  }, []);

  const handleInputChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:8080/api/auth/update/${user.userId}`, profileData);
      localStorage.setItem('user', JSON.stringify(response.data));
      alert("Profile and Address updated successfully! ✅");
      setIsEditing(false);
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update profile.");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Account</h1>
        <button onClick={() => setIsEditing(!isEditing)} className="edit-toggle">
          {isEditing ? 'Cancel' : 'Edit Profile & Address'}
        </button>
      </div>

      <div className="profile-grid">
        <section className="profile-card">
          <h3>Personal & Shipping Details</h3>
          <form onSubmit={handleUpdate} className="profile-form">
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" name="username" disabled={!isEditing} value={profileData.username} onChange={handleInputChange} />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input type="email" name="email" disabled={!isEditing} value={profileData.email} onChange={handleInputChange} />
            </div>
            <div className="input-group">
              <label>Phone Number</label>
              <input type="text" name="phone" disabled={!isEditing} value={profileData.phone} onChange={handleInputChange} />
            </div>
            <div className="input-group">
              <label>House No / Area</label>
              <input type="text" name="houseNo" disabled={!isEditing} value={profileData.houseNo} onChange={handleInputChange} />
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>City</label>
                <input type="text" name="city" disabled={!isEditing} value={profileData.city} onChange={handleInputChange} />
              </div>
              <div className="input-group">
                <label>Pincode</label>
                <input type="text" name="pincode" disabled={!isEditing} value={profileData.pincode} onChange={handleInputChange} />
              </div>
            </div>
            {isEditing && <button type="submit" className="save-btn">Save All Changes</button>}
          </form>
        </section>

        <section className="profile-card orders-section">
          <h3>Order History</h3>
          {orders.length === 0 ? (
            <p className="empty-msg">No orders placed yet.</p>
          ) : (
            <div className="order-list">
              {orders.map(order => (
                <div key={order.orderId} className="order-card-expanded">
                  <div className="order-header-info">
                    <span className="order-id">#ORD-{order.orderId}</span>
                    {/* Display formatted date */}
                    <span className="order-date">{new Date(order.orderDate).toLocaleString()}</span>
                  </div>
                  
                  {/* Display item images */}
                  <div className="order-items-preview">
                    {order.items?.map(item => (
                      <div key={item.id} className="order-item-row">
                        <img src={item.productImage} alt={item.productName} className="order-img-small" />
                        <p>{item.productName} (x{item.quantity})</p>
                      </div>
                    ))}
                  </div>

                  <div className="order-shipping-summary">
                    <p><strong>Shipping to:</strong> {order.fullName}, {order.houseNo}, {order.city} - {order.pincode}</p>
                  </div>

                  <div className="order-price-status">
                    <span className="total-amt">₹{order.totalAmount}</span>
                    <span className={`status-badge ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Profile;