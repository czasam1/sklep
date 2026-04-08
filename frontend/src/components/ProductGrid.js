import { useMemo, memo } from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = memo(({ products, filter, onFilterChange, onProductClick, onAddToCart }) => {
  const filters = useMemo(() => [
    { id: 'all', label: 'Wszystko' },
    { id: 'pouch', label: 'Kosmetyczki' },
    { id: 'bag', label: 'Torebki' },
    { id: 'tote', label: 'Torby' }
  ], []);

  const countLabel = useMemo(() => {
    const count = products.length;
    if (filter === 'all') return `${count} sztuk`;
    if (filter === 'pouch') return `${count} kosmetyczek`;
    if (filter === 'bag') return `${count} torebek`;
    if (filter === 'tote') return `${count} toreb`;
    return `${count} produktów`;
  }, [products.length, filter]);

  return (
    <section id="shop" className="product-section">
      <div className="section-header">
        <h2 className="section-title">Kolekcja</h2>
        <span className="section-count">{countLabel}</span>
      </div>

      <div className="filter-bar">
        {filters.map(f => (
          <button
            key={f.id}
            className={`filter-btn ${filter === f.id ? 'active' : ''}`}
            onClick={() => onFilterChange(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={onProductClick}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;