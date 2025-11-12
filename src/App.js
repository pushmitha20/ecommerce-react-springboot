import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    imageUrl: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  const API_URL = "http://localhost:8080/api/products";

  // Fetch all products
  const fetchProducts = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add or Update product
  const handleSubmit = (e) => {
    e.preventDefault();

    const method = isEditing ? "PUT" : "POST";
    const url = isEditing ? `${API_URL}/${formData.id}` : API_URL;

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then(() => {
        fetchProducts();
        setFormData({ id: "", name: "", description: "", price: "", imageUrl: "" });
        setIsEditing(false);
      })
      .catch((err) => console.error("Error saving product:", err));
  };

  // Delete product
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => fetchProducts())
      .catch((err) => console.error("Error deleting product:", err));
  };

  // Edit product
  const handleEdit = (product) => {
    setFormData(product);
    setIsEditing(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛍️ E-Commerce Products</h1>

      {/* Product Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="imageUrl"
          placeholder="Image URL"
          value={formData.imageUrl}
          onChange={handleChange}
        />

        {/* Image Preview */}
        {formData.imageUrl && (
          <div style={{ margin: "10px 0" }}>
            <p>Image Preview:</p>
            <img
              src={formData.imageUrl}
              alt="Preview"
              style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "10px" }}
            />
          </div>
        )}

        <button type="submit">{isEditing ? "Update Product" : "Add Product"}</button>
      </form>

      {/* Products List */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "10px",
                width: "200px",
                textAlign: "center",
              }}
            >
              {product.imageUrl && (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={{ width: "100%", height: "150px", objectFit: "cover" }}
                />
              )}
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>💰 {product.price} LKR</p>
              <button onClick={() => handleEdit(product)}>Edit</button>
              <button onClick={() => handleDelete(product.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
