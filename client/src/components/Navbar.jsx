// src/components/Navbar.jsx
import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const location = useLocation();

  const styles = {
    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'linear-gradient(90deg, #0072ff, #00c6ff)',
      padding: '15px 40px',
      color: 'white',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },
    logo: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '1.8rem',
      fontWeight: '700',
      cursor: 'pointer',
      textDecoration: 'none',
      color: 'white',
    },
    navLinks: {
      display: 'flex',
      gap: '25px',
      listStyle: 'none',
      margin: 0,
    },
    link: {
      color: 'white',
      textDecoration: 'none',
      fontWeight: 500,
      fontSize: '1rem',
      transition: 'color 0.3s ease',
    },
    cartLink: {
      position: 'relative',
      color: 'white',
      textDecoration: 'none',
      fontWeight: 500,
    },
    badge: {
      position: 'absolute',
      top: '-8px',
      right: '-10px',
      background: 'red',
      color: 'white',
      borderRadius: '50%',
      fontSize: '0.7rem',
      padding: '3px 6px',
    },
  };

  return (
    <nav style={styles.navbar}>
      <Link to="/" style={styles.logo}>
        MERN SHOP
      </Link>

      <ul style={styles.navLinks}>
        <li>
          <Link to="/" style={styles.link}>
            Home
          </Link>
        </li>
       
        <li>
          <Link to="/admin/login" style={styles.link}>
            Admin
          </Link>
        </li>
        <li>
          <Link to="/cart" style={styles.cartLink}>
            {location.pathname === "/cart" ? "🛒 Your Cart" : "🛒 Cart"}
            {cart.length > 0 && (
              <span style={styles.badge}>{cart.length}</span>
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
