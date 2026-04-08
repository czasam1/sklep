import { useState, memo, useCallback } from 'react';
import './ProductCard.css';

const ProductCard = memo(({ product, onProductClick, onAddToCart }) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = useCallback((e) => {
    e.stopPropagation();
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  }, [product, onAddToCart]);

  const handleClick = useCallback(() => {
    onProductClick(product);
  }, [product, onProductClick]);

  return (
    <div className="product-card" onClick={handleClick}>
      <div className="product-img">
        {product.badge && (
          <div className="product-badge">{product.badge}</div>
        )}
        <div dangerouslySetInnerHTML={{ __html: product.thumbnail }} />
      </div>
      <div className="product-name">{product.name}</div>
      <div className="product-desc">{product.description}</div>
      <div className="product-footer">
        <span className="product-price">{product.price} zł</span>
        <button 
          className={`add-btn ${isAdded ? 'added' : ''}`}
          onClick={handleAddToCart}
        >
          {isAdded ? 'Dodano' : 'Do koszyka'}
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;