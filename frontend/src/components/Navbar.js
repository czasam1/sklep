import { useState, useEffect, useMemo, useCallback, memo } from 'react';
import './Navbar.css';

const Navbar = memo(({ cartCount, onCartClick, theme, onThemeChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const themes = useMemo(() => [
    { id: 'artisan', label: 'Rzemiosło', icon: '🌾' },
    { id: 'dark', label: 'Ciemny', icon: '🌙' },
    { id: 'minimal', label: 'Minimalistyczny', icon: '⚪' },
    { id: 'wheat', label: 'Pola Pszenicy', icon: '🌾' },
    { id: 'terracotta', label: 'Glina', icon: '🏺' },
    { id: 'sage', label: 'Szałwia', icon: '🌿' },
    { id: 'autumn', label: 'Jesienny', icon: '🍂' },
    { id: 'rustic', label: 'Drewno', icon: '🪵' },
    { id: 'coastal', label: 'Nadmorski', icon: '🌊' }
  ], []);

  const handleThemeSelect = useCallback((themeId) => {
    onThemeChange(themeId);
    setThemeMenuOpen(false);
  }, [onThemeChange]);

  const toggleThemeMenu = useCallback(() => {
    setThemeMenuOpen(prev => !prev);
  }, []);

  const closeThemeMenu = useCallback(() => {
    setThemeMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="nav-logo">
            Straw <span>&</span> Stitch
          </a>
          
          <div className="nav-center">
            <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
              <li><a href="#shop" onClick={closeMobileMenu}>Sklep</a></li>
              <li><a href="#about" onClick={closeMobileMenu}>Nasza historia</a></li>
              <li><a href="#" onClick={closeMobileMenu}>Kontakt</a></li>
            </ul>
          </div>
          
          <div className="nav-actions">
            <div className="theme-switcher-container">
              <button 
                className="theme-toggle-btn"
                onClick={toggleThemeMenu}
                title="Zmień motyw"
              >
                🎨
              </button>
              
              {themeMenuOpen && (
                <>
                  <div 
                    className="theme-overlay" 
                    onClick={closeThemeMenu}
                  />
                  <div className="theme-switcher">
                    {themes.map(t => (
                      <button
                        key={t.id}
                        className={`theme-btn ${theme === t.id ? 'active' : ''}`}
                        onClick={() => handleThemeSelect(t.id)}
                        title={t.label}
                      >
                        <span className="theme-icon">{t.icon}</span>
                        <span className="theme-label">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            
            <button className="nav-cart" onClick={onCartClick}>
              <div className={`cart-icon ${cartCount > 0 ? 'has-items' : ''}`}>
                {cartCount}
              </div>
              <span className="cart-label">Koszyk</span>
            </button>
            
            <button 
              className="mobile-menu-btn"
              onClick={toggleMobileMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
      
      {mobileMenuOpen && (
        <div 
          className="mobile-menu-overlay" 
          onClick={closeMobileMenu}
        />
      )}
    </>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;