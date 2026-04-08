import './Cart.css';

const Cart = ({ isOpen, onClose, items, onRemoveItem }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    alert('Płatność wkrótce dostępna! Skontaktuj się z nami, aby złożyć zamówienie.');
  };

  return (
    <>
      <div 
        className={`cart-overlay ${isOpen ? 'open' : ''}`} 
        onClick={onClose}
      />
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Twój koszyk</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              Twój koszyk jest pusty.<br />Dodaj coś pięknego.
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <div dangerouslySetInnerHTML={{ __html: item.thumbnail }} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{item.price} zł</div>
                </div>
                <button 
                  className="cart-item-remove" 
                  onClick={() => onRemoveItem(item.id)}
                >
                  usuń
                </button>
              </div>
            ))
          )}
        </div>
        
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Razem</span>
              <span>{total} zł</span>
            </div>
            <button className="btn-checkout" onClick={handleCheckout}>
              Przejdź do płatności
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;