import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  
  // Expanded state to include 'state' and other address fields
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    phone: '',
    houseNo: '',
    city: '',
    state: '',
    pincode: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      // Connects to Spring Boot backend
      const response = await axios.post(`http://localhost:8080${endpoint}`, formData);
      const userData = response.data;

      // Save user info to localStorage
      localStorage.setItem('user', JSON.stringify(userData));

      alert(isLogin ? "Welcome back to Forever Apparel!" : "Registration Successful! Please login.");
      
      if (isLogin) {
        if (userData.role === 'ADMIN') {
          navigate('/admin'); 
        } else {
          navigate('/'); 
        }
        window.location.reload(); 
      } else {
        setIsLogin(true); 
      }
      
    } catch (err) {
      console.error("Auth Error:", err);
      const errorMsg = err.response?.data || "Authentication failed. Please check your credentials.";
      alert(errorMsg);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-toggle">
          <button 
            className={isLogin ? "active" : ""} 
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={!isLogin ? "active" : ""} 
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <h2 className="auth-title">{isLogin ? "Welcome Back" : "Create Account"}</h2>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <input
              type="text"
              name="username"
              placeholder="Full Name"
              className="auth-input"
              onChange={handleInputChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="auth-input"
            onChange={handleInputChange}
            required
          />

          {/* Registration-only Address Fields */}
          {!isLogin && (
            <>
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                className="auth-input"
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="houseNo"
                placeholder="House No / Street / Area"
                className="auth-input"
                onChange={handleInputChange}
                required
              />
              <div className="auth-input-row">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  className="auth-input"
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  className="auth-input"
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode"
                  className="auth-input"
                  onChange={handleInputChange}
                  required
                />
              </div>
            </>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="auth-input"
            onChange={handleInputChange}
            required
          />
          <button type="submit" className="auth-submit-btn">
            {isLogin ? "Login to Account" : "Join Forever Apparel"}
          </button>
        </form>
        
        <p className="auth-switch-text">
          {isLogin ? "New to Forever Apparel?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Sign Up" : " Sign In"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Auth;