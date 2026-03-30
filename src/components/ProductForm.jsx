import { useState } from "react";
import axios from "axios";

function ProductForm() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

     const api = "https://product-api-backend-2.onrender.com/api/products"
    await axios.post(api, {
      name,
      price,
      category,
    });

    setName("");
    setPrice("");
    setCategory("");

    window.location.reload();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button className="add-btn">Add Product</button>
    </form>
  );
}

export default ProductForm;