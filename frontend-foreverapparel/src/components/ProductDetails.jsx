import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetails.css';

const ProductDetails = ({ products }) => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('');
  
  // Find the current product
  const product = products.find(p => p.productId === parseInt(id));

  // Filter products in the same category, excluding the current one
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.productId !== parseInt(id))
    .slice(0, 4);

  // Auto-scroll to top when the product ID changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSize(''); // Reset size selection for new product
  }, [id]);

  if (!product) return <div className="loading">Product not found...</div>;

  return (
    <div className="product-details-container">
      <div className="main-product-section">
        {/* Left Section: Image */}
        <div className="product-image-box">
          <img src={product.imageUrl} alt={product.name} />
        </div>

        {/* Right Section: Info & Selection */}
        <div className="product-info-box">
          <h1 className="product-title">{product.name}</h1>
          <p className="price">₹{product.price}</p>
          
          {/* Added Product Description Section */}
          <div className="description-section">
            <h3>Description</h3>
            <p>
              {product.description || 
              "Elevate your street style with this premium piece from Forever Apparel. Crafted from high-quality materials, this item redefines modern fashion standards with a perfect blend of comfort and durability."}
            </p>
          </div>
          
          <div className="size-selection">
            <p>Select Size</p>
            <div className="size-buttons">
              {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <button 
                  key={size}
                  className={selectedSize === size ? 'active' : ''}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button className="add-to-cart-btn" disabled={!selectedSize}>
            {selectedSize ? 'ADD TO CART' : 'SELECT A SIZE'}
          </button>
          
          <div className="product-policies">
            <p>✓ 100% Original product.</p>
            <p>✓ Cash on delivery is available.</p>
            <p>✓ Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="related-products">
          <h2 className="related-title"><span>RELATED</span> PRODUCTS</h2>
          <div className="related-grid">
            {relatedProducts.map(item => (
              <Link to={`/product/${item.productId}`} key={item.productId} className="related-card">
                <img src={item.imageUrl} alt={item.name} />
                <p>{item.name}</p>
                <span>₹{item.price}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;