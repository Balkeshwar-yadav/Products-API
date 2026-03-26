import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div className="container">
      <h1>Product Manager</h1>
      <ProductForm />
      <ProductList />
    </div>
  );
}

export default App;