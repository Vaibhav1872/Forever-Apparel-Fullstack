import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  
  const [newProduct, setNewProduct] = useState({
    name: '', 
    category: '', 
    price: '', 
    imageUrl: '',
    description: '' 
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [pRes, uRes, oRes] = await Promise.all([
        axios.get('http://localhost:8080/api/products'),
        axios.get('http://localhost:8080/api/auth/all'),
        axios.get('http://localhost:8080/api/orders/all')
      ]);
      setProducts(pRes.data);
      setUsers(uRes.data);
      setOrders(oRes.data);
    } catch (err) {
      console.error("Error fetching admin data:", err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/products', newProduct);
      alert("Product added to Oracle! ✅");
      setNewProduct({ name: '', category: '', price: '', imageUrl: '', description: '' });
      fetchAllData();
    } catch (err) { 
      alert("Failed to add product. Ensure 'description' column exists in Oracle."); 
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:8080/api/products/${id}`);
        fetchAllData();
      } catch (err) {
        alert("Cannot delete product: It might be linked to existing orders.");
      }
    }
  };

  // --- NEW: Handle Delete User Functionality ---
  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user? This cannot be undone.")) {
      try {
        await axios.delete(`http://localhost:8080/api/auth/delete/${userId}`);
        alert("User removed from database! ✅");
        fetchAllData();
      } catch (err) {
        alert("Failed to delete user. They may be linked to active orders.");
      }
    }
  };

  return (
    <div className="admin-page">
      <h1>Admin Command Center</h1>
      
      <div className="admin-grid">
        {/* Section 1: Add Product Form */}
        <section className="admin-card add-section">
          <h3>Add New Product</h3>
          <form onSubmit={handleAddProduct} className="admin-form">
            <input type="text" placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
            <input type="text" placeholder="Category" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} required />
            <input type="number" placeholder="Price (₹)" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
            <input type="text" placeholder="Image URL" value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})} required />
            
            <textarea 
              placeholder="Product Description" 
              value={newProduct.description} 
              onChange={e => setNewProduct({...newProduct, description: e.target.value})} 
              className="admin-textarea"
              required
            ></textarea>
            
            <button type="submit" className="admin-btn add">SAVE TO ORACLE</button>
          </form>
        </section>

        {/* Section 2: User Management (UPDATED with Delete) */}
        <section className="admin-card">
          <h3>Registered Users ({users.length})</h3>
          <div className="scroll-box">
            {users.map(u => (
              <div key={u.userId} className="admin-list-item">
                <div className="item-info">
                  <p><strong>{u.username}</strong></p>
                  <span>{u.email}</span>
                </div>
                <div className="admin-actions">
                  <span className={`role-tag ${u.role?.toLowerCase()}`}>{u.role}</span>
                  {/* Protection: Don't show delete for Admin accounts */}
                  {u.role !== 'ADMIN' && (
                    <button 
                      onClick={() => handleDeleteUser(u.userId)} 
                      className="del-btn-mini"
                    >
                      DELETE
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Global Orders */}
        <section className="admin-card full-width">
          <h3>Global Orders ({orders.length})</h3>
          <div className="scroll-box-large">
            {orders.map(o => (
              <div key={o.orderId} className="admin-order-card">
                <div className="order-main-info">
                  <p><strong>#ORD-{o.orderId}</strong> - {o.fullName}</p>
                  <p className="order-total">₹{o.totalAmount} | <span className="success">{o.status}</span></p>
                </div>
                <div className="order-items-mini">
                   {o.items?.map(item => (
                     <div key={item.id} className="mini-item">
                        <img src={item.productImage} alt="" width="30" />
                        <span>{item.productName} (x{item.quantity})</span>
                     </div>
                   ))}
                </div>
                <p className="order-address">{o.houseNo}, {o.city} - {o.pincode}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Inventory Management */}
        <section className="admin-card">
          <h3>Product Inventory</h3>
          <div className="scroll-box">
            {products.map(p => (
              <div key={p.productId} className="admin-list-item">
                <div className="item-preview">
                  <img src={p.imageUrl} alt="" className="admin-thumb" />
                  <div className="admin-item-details">
                    <p>{p.name} - <strong>₹{p.price}</strong></p>
                    <small className="category-label">{p.category}</small>
                  </div>
                </div>
                <button onClick={() => deleteProduct(p.productId)} className="del-btn">DELETE</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;