import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { 
    const fetchProducts = async () => {
      try {
        const res = await fetch("/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  },[]);

  return (
    <div className="home-container">
      <div className="hero-banner">
        <h1>Welcome to QuickShop</h1>
        <p>Discover the best products at unbeatable prices.</p>
      </div>
      <h2>Products</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
export default Home;
