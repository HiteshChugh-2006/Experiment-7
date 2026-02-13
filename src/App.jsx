import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

function App() {
  return (
    <div className="app-container">
      {products.map((p, index) => (
        <ProductCard key={index} {...p} />
      ))}
    </div>
  );
}

export default App;
