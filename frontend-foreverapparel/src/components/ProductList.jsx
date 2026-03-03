import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Added Link for navigation
import { useCart } from '../context/CartContext';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get('http://localhost:8080/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error("API Error:", err));
  }, []);

  return (
    <div className="catalog-container">
      <div className="catalog-header">
        <h2 className="section-title">— LATEST COLLECTIONS —</h2>
        <p className="section-subtitle">Discover the new standards of modern apparel.</p>
      </div>

      <div className="product-grid">
        {products.map((p) => (
          <div key={p.productId} className="product-card">
            {/* Wrap image and info in Link to enable clicking to details */}
            <Link to={`/product/${p.productId}`} className="product-link">
              <div className="product-image-wrapper">
                <img 
                  src={p.imageUrl || 'https://via.placeholder.com/400x500?text=No+Image'} 
                  alt={p.name} 
                  className="product-image" 
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">{p.name}</h3>
                <p className="product-category">{p.category}</p>
                <p className="product-price">₹{p.price}</p>
              </div>
            </Link>

            {/* Keep the Add to Cart button separate if you want quick-add */}
            <button 
              className="add-to-cart-btn"
              onClick={(e) => {
                e.preventDefault(); // Prevents navigating to details when clicking button
                addToCart(p);
              }}
            >
              ADD TO CART
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;