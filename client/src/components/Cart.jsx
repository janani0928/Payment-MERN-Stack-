import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { loadStripe } from "@stripe/stripe-js";
import { CartContext } from '../context/CartContext';

const stripePromise = loadStripe("pk_test_51SLKTqEBr1lneeJbtGFhbfc7iGePb5ISs193Om7Wuuw5mKZlBNxlydAgURyGMKujqF5jgmu0YrY16Asx85jkPZ2t00kPQJWNri");

const Cart = () => {
  const { cart, clearCart } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const navigate = useNavigate();

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  const styles = {
    container: {
      padding: '40px',
      fontFamily: 'Poppins, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      color: '#333',
    },
    title: {
      textAlign: 'center',
      fontSize: '2rem',
      marginBottom: '30px',
      color: '#222',
    },
    cartGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '20px',
      marginBottom: '30px',
    },
    card: {
      border: '1px solid #ccc',
      borderRadius: '10px',
      padding: '15px',
      width: '250px',
      textAlign: 'center',
      backgroundColor: '#fff',
      boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    },
    image: {
      width: '100%',
      height: '150px',
      objectFit: 'cover',
      borderRadius: '8px',
      marginBottom: '10px',
    },
    name: {
      fontSize: '1.1rem',
      fontWeight: '500',
      marginBottom: '5px',
    },
    price: {
      color: '#e63946',
      fontWeight: '600',
      marginBottom: '10px',
    },
    total: {
      textAlign: 'center',
      fontSize: '1.3rem',
      fontWeight: '600',
      marginTop: '20px',
    },
    paymentContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px',
      marginTop: '20px',
    },
    radioLabel: {
      fontSize: '1rem',
      color: '#333',
      cursor: 'pointer',
    },
    button: {
      display: 'block',
      margin: '30px auto 0 auto',
      backgroundColor: '#007bff',
      color: '#fff',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '8px',
      fontWeight: '500',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'background-color 0.3s ease, transform 0.2s ease',
    },
  };

  const handleCheckOut = async () => {
    if (paymentMethod === "stripe") {
      try {
        const cartItems = cart.map(item => ({
          productId: item._id,
          quantity: 1,
        }));

        const response = await axios.post(
          "http://localhost:5000/api/payment/checkout",
          { cartItems }
        );

        window.location.href = response.data.url;
      } catch (err) {
        console.error("Stripe error", err);
        alert("Stripe checkout failed");
      }
    }

    if (paymentMethod === "cod") {
      alert("Cash on delivery order placed");
      clearCart();
      navigate("/");
    }
  };

  if (cart.length === 0) return <p style={{ textAlign: 'center' }}>Your cart is empty</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your Cart</h2>
      <div style={styles.cartGrid}>
        {cart.map((item, idx) => (
          <div key={idx} style={styles.card}>
            {item.image && (
              <img
                src={`http://localhost:5000/${item.image}`}
                alt={item.name}
                style={styles.image}
              />
            )}
            <h4 style={styles.name}>{item.name}</h4>
            <p style={styles.price}>₹{item.price}</p>
          </div>
        ))}
      </div>

      <h3 style={styles.total}>Total: ₹{totalAmount}</h3>

      <div style={styles.paymentContainer}>
        <label style={styles.radioLabel}>
          <input
            type="radio"
            value="stripe"
            checked={paymentMethod === "stripe"}
            onChange={() => setPaymentMethod("stripe")}
          />{" "}
          Pay with Stripe
        </label>

        <label style={styles.radioLabel}>
          <input
            type="radio"
            value="cod"
            checked={paymentMethod === "cod"}
            onChange={() => setPaymentMethod("cod")}
          />{" "}
          Cash on Delivery
        </label>
      </div>

      <button
        onClick={handleCheckOut}
        style={styles.button}
        onMouseEnter={(e) => (e.target.style.backgroundColor = '#0056b3')}
        onMouseLeave={(e) => (e.target.style.backgroundColor = '#007bff')}
      >
        Place Order
      </button>
    </div>
  );
};

export default Cart;
