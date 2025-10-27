import React, { useState } from 'react';
import axios from 'axios';

const AdminAddProduct = () => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: ''
  });

  const [imageFile, setImageFile] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = e => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!imageFile) {
      alert("Please select an image file.");
      return;
    }

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('price', form.price);
    formData.append('description', form.description);
    formData.append('image', imageFile);

    try {
      await axios.post("http://localhost:5000/api/products/add", formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      alert('Product added successfully!');
      setForm({ name: '', price: '', description: ''});
      setImageFile(null);
    } catch (err) {
      console.error(err);
      alert('Error adding product.');
    }
  };


  return (
    <form onSubmit={handleSubmit} style={styles.container}>
      <h2 style={styles.title}>Admin: Add Product</h2>

      <input
        type="text"
        name="name"
        placeholder="Product name"
        value={form.name}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
        style={styles.input}
      />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        required
        style={styles.fileInput}
      />

      <button
        type="submit"
        style={styles.button}
        onMouseEnter={(e) => (e.target.style.backgroundColor = '#0056b3')}
        onMouseLeave={(e) => (e.target.style.backgroundColor = '#007bff')}
      >
        Add Product
      </button>
    </form>
  );
};

export default AdminAddProduct;


  // ✅ CSS-in-JS
  const styles = {
    container: {
      maxWidth: '500px',
      margin: '150px auto',
      padding: '30px',
      backgroundColor: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      fontFamily: 'Poppins, sans-serif',
    },
    title: {
      textAlign: 'center',
      fontSize: '1.8rem',
      fontWeight: '600',
      marginBottom: '25px',
      color: '#222',
    },
    input: {
      width: '100%',
      padding: '12px 14px',
      marginBottom: '18px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      fontSize: '1rem',
      outline: 'none',
      transition: 'border-color 0.2s ease',
    },
    fileInput: {
      marginBottom: '20px',
    },
    button: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#007bff',
      color: '#fff',
      fontWeight: '600',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'background-color 0.3s ease',
    },
  };