import { useEffect, useState } from "react";
import axios from "axios";
import ProductItem from "./ProductItem";

function ProductList() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const api = "https://product-api-backend-2.onrender.com/api/products"
  const fetchProducts = async () => {
    const res = await axios.get(api);
    setProducts(res.data);
  };

  return (
    <div>
      {products.map((product) => (
        <ProductItem key={product._id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;