import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 
import './Navbar.css';

const Navbar = () => {
  const { cart, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  // Retrieve user data from localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    alert("Logged out successfully");
    navigate('/login');
    window.location.reload(); // Refresh to clear all states
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" className="logo-link">
          FOREVER <span className="logo-accent">APPAREL</span>
        </Link>
      </div>

      <div className="nav-right">
        <div className="nav-links">
          <Link to="/" className="nav-link">Store</Link>
          
          {!user ? (
            <Link to="/login" className="nav-link">Login</Link>
          ) : (
            <>
              {/* Added Profile link here */}
              <Link to="/profile" className="nav-link">Profile</Link>
              <span onClick={handleLogout} className="nav-link logout-btn">Logout</span>
            </>
          )}
        </div>

        {/* Shopping Bag Trigger */}
        <div className="cart-trigger" onClick={() => setIsCartOpen(true)}>
          <span className="bag-icon">Cart 👜</span>
          {totalItems > 0 && <span className="bag-count">{totalItems}</span>}
        </div>

        {/* Only show Admin Panel if user is an ADMIN */}
        {user?.role === 'ADMIN' && (
          <Link to="/admin" className="nav-link admin-link">Admin Panel</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;