import { useState } from "react";
import axios from "axios";

function ProductItem({ product }) {

  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const [category, setCategory] = useState(product.category);

   const api = "https://product-api-backend-2.onrender.com/api/products"

  const updateProduct = async () => {
    
    await axios.put(
      `${api}/${product._id}`,
      { name, price, category }
    );

    window.location.reload();
  };

  const deleteProduct = async () => {
    await axios.delete(
      `${api}/${product._id}`
    );

    window.location.reload();
  };

  return (
    <div className="card">

      {edit ? (
        <div style={{ width: "100%" }}>
          <input value={name} onChange={(e)=>setName(e.target.value)} />
          <input value={price} onChange={(e)=>setPrice(e.target.value)} />
          <input value={category} onChange={(e)=>setCategory(e.target.value)} />

          <button className="edit-btn" onClick={updateProduct}>
            Save
          </button>

          <button onClick={()=>setEdit(false)}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <div>
            <h3>{product.name}</h3>
            <p>₹ {product.price}</p>
            <small>{product.category}</small>
          </div>

          <div>
            <button className="edit-btn" onClick={()=>setEdit(true)}>
              Edit
            </button>

            <button className="delete-btn" onClick={deleteProduct}>
              Delete
            </button>
          </div>
        </>
      )}

    </div>
  );
}

export default ProductItem;