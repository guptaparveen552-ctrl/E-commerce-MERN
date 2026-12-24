import React, { useState, useEffect } from "react";
import ProductCard from "../Components/ProductCard";
import "../Styles/shop.css";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="shop-container">
      <header className="shop-header">
        <div>
          <p className="shop-eyebrow">Discover products</p>
          <h1>Shop</h1>
        </div>
        <label className="shop-search">
          <span className="shop-search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </header>
      {loading ? (
        <p className="shop-status">Loading products...</p>
      ) : filteredProducts.length === 0 ? (
        <p className="shop-status">
          {search ? `No products found for "${search}".` : "No products available."}
        </p>
      ) : (
        <div className="shop-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Shop;
