import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../Redux/cartSlice';
import '../Styles/product.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    setQuantity(1);
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/products/${id}`);
        if (!res.ok) throw new Error('Failed to fetch product');
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.log(err);
      }
      finally{
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const stock = Number(product?.stock ?? 0);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        stock,
        quantity
      }));
      alert('Successfully added to your cart');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', margin: '100px', color: '#f97316' }}>Loading Product...</div>;
  }

  if (!product) {
    return <div style={{ textAlign: 'center', margin: '100px', color: '#ef4444' }}>Product Not Found</div>;
  }

  return (
    <div className="product-detail">
      <Link to="/shop" className="back-link">Back to Products</Link>
      <div className="product-detail-card">
        {product.imageUrl && (
          <img src={product.imageUrl} alt={product.name} className="product-detail-image" />
        )}
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          {product.description && <p>{product.description}</p>}
          <p className="product-price">₹{product.price}</p>
          <p className="product-stock">Available Stock: {stock}</p>
          
          <button type="button" onClick={handleAddToCart} disabled={stock < 1}>
            {stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;