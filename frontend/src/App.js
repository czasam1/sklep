import { useState, useEffect, useCallback, useMemo } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import { productsData } from './data/products';

function App() {
  const [theme, setTheme] = useState('artisan');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.body.className = `theme-${theme}`;
  }, [theme]);

  const addToCart = useCallback((product) => {
    setCart(prevCart => [...prevCart, { ...product, id: Date.now() }]);
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  }, []);

  const filteredProducts = useMemo(() => 
    filter === 'all' 
      ? productsData 
      : productsData.filter(p => p.category === filter),
    [filter]
  );

  const handleCartOpen = useCallback(() => setIsCartOpen(true), []);
  const handleCartClose = useCallback(() => setIsCartOpen(false), []);
  const handleProductClose = useCallback(() => setSelectedProduct(null), []);

  return (
    <div className="App">
      <Navbar 
        cartCount={cart.length}
        onCartClick={handleCartOpen}
        theme={theme}
        onThemeChange={setTheme}
      />
      
      <Hero />
      
      <ProductGrid 
        products={filteredProducts}
        filter={filter}
        onFilterChange={setFilter}
        onProductClick={setSelectedProduct}
        onAddToCart={addToCart}
      />
      
      <div className="about-strip" id="about">
        <div className="about-text">
          <h2>Robione powoli,<br /><em>celowo.</em></h2>
          <p>Każdy element w tej kolekcji jest robiony ręcznie — żadnej fabryki, żadnego pośpiechu. Każda torba i kosmetyczka zaczyna się jako kawałek materiału i staje się czymś, co będziesz nosić przez lata.</p>
          <p>Nie robimy masowej produkcji. Stawiamy na troskę, rzemiosło i czasami bolejące palce.</p>
        </div>
        <div className="about-stats">
          <div className="stat">
            <div className="stat-number">100%</div>
            <div className="stat-label">Ręcznie robione</div>
          </div>
          <div className="stat">
            <div className="stat-number">1</div>
            <div className="stat-label">Twórca</div>
          </div>
          <div className="stat">
            <div className="stat-number">0</div>
            <div className="stat-label">Użytych maszyn</div>
          </div>
          <div className="stat">
            <div className="stat-number">∞</div>
            <div className="stat-label">Włożonej miłości</div>
          </div>
        </div>
      </div>
      
      <Footer />
      
      <Cart 
        isOpen={isCartOpen}
        onClose={handleCartClose}
        items={cart}
        onRemoveItem={removeFromCart}
      />
      
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct}
          onClose={handleProductClose}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}

export default App;