import { useState, useEffect, useCallback, memo } from 'react';
import './ProductDetail.css';

const ProductDetail = memo(({ product, onClose, onAddToCart }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  // Pinch-to-zoom states
  const [initialDistance, setInitialDistance] = useState(0);
  const [initialScale, setInitialScale] = useState(1);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleTouchStart = useCallback((e) => {
    if (e.touches.length === 1 && !isFullscreen) {
      setTouchStart(e.targetTouches[0].clientX);
    }
  }, [isFullscreen]);

  const handleTouchMove = useCallback((e) => {
    if (e.touches.length === 1 && !isFullscreen) {
      setTouchEnd(e.targetTouches[0].clientX);
    }
  }, [isFullscreen]);

  const handleTouchEnd = useCallback(() => {
    if (isFullscreen) return;
    
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentImage < product.images.length - 1) {
      setCurrentImage(currentImage + 1);
    }
    if (isRightSwipe && currentImage > 0) {
      setCurrentImage(currentImage - 1);
    }
  }, [isFullscreen, touchStart, touchEnd, currentImage, product.images.length]);

  // Desktop drag handlers
  const handleMouseDown = useCallback((e) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  }, [scale, position]);

  const handleMouseMove = useCallback((e) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  }, [isDragging, scale, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Mobile pinch-to-zoom and pan handlers
  const getTouchDistance = useCallback((touch1, touch2) => {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }, []);

  const handleFullscreenTouchStart = useCallback((e) => {
    if (e.touches.length === 2) {
      // Pinch gesture - two fingers
      e.preventDefault();
      const distance = getTouchDistance(e.touches[0], e.touches[1]);
      setInitialDistance(distance);
      setInitialScale(scale);
    } else if (e.touches.length === 1 && scale > 1) {
      // Pan gesture - one finger when zoomed
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y
      });
    }
  }, [scale, position, getTouchDistance]);

  const handleFullscreenTouchMove = useCallback((e) => {
    if (e.touches.length === 2) {
      // Pinch zoom
      e.preventDefault();
      const distance = getTouchDistance(e.touches[0], e.touches[1]);
      const newScale = Math.max(1, Math.min(4, (distance / initialDistance) * initialScale));
      setScale(newScale);
      
      // Reset position when zooming out to 1
      if (newScale === 1) {
        setPosition({ x: 0, y: 0 });
      }
    } else if (e.touches.length === 1 && isDragging && scale > 1) {
      // Pan when zoomed
      e.preventDefault();
      setPosition({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y
      });
    }
  }, [getTouchDistance, initialDistance, initialScale, isDragging, scale, dragStart]);

  const handleFullscreenTouchEnd = useCallback((e) => {
    if (e.touches.length < 2) {
      setInitialDistance(0);
    }
    if (e.touches.length === 0) {
      setIsDragging(false);
    }
  }, []);

  const openFullscreen = () => {
    setIsFullscreen(true);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const zoomIn = () => {
    setScale(Math.min(4, scale + 0.5));
  };

  const zoomOut = () => {
    const newScale = Math.max(1, scale - 0.5);
    setScale(newScale);
    if (newScale === 1) {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    setTimeout(() => onClose(), 300);
  };

  return (
    <>
      <div className="product-detail-overlay" onClick={onClose} />
      <div className="product-detail-modal">
        <button className="close-detail-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="product-detail-content">
          <div className="product-detail-gallery">
            <div 
              className="gallery-main"
              onClick={openFullscreen}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="zoom-hint">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>Kliknij aby powiększyć</span>
              </div>
              <div 
                className="gallery-track"
                style={{ transform: `translateX(-${currentImage * 100}%)` }}
              >
                {product.images.map((img, idx) => (
                  <div key={idx} className="gallery-slide">
                    <div dangerouslySetInnerHTML={{ __html: img }} />
                  </div>
                ))}
              </div>
            </div>

            <div className="gallery-nav">
              <button 
                className="gallery-btn prev"
                onClick={() => setCurrentImage(Math.max(0, currentImage - 1))}
                disabled={currentImage === 0}
              >
                ‹
              </button>
              <div className="gallery-dots">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    className={`gallery-dot ${idx === currentImage ? 'active' : ''}`}
                    onClick={() => setCurrentImage(idx)}
                  />
                ))}
              </div>
              <button 
                className="gallery-btn next"
                onClick={() => setCurrentImage(Math.min(product.images.length - 1, currentImage + 1))}
                disabled={currentImage === product.images.length - 1}
              >
                ›
              </button>
            </div>

            <div className="gallery-thumbnails">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  className={`thumbnail ${idx === currentImage ? 'active' : ''}`}
                  onClick={() => setCurrentImage(idx)}
                >
                  <div dangerouslySetInnerHTML={{ __html: img }} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-detail-info">
            {product.badge && <div className="detail-badge">{product.badge}</div>}
            <h2 className="detail-name">{product.name}</h2>
            <div className="detail-price">{product.price} zł</div>
            <p className="detail-desc">{product.description}</p>
            
            <div className="detail-features">
              <h3>Cechy</h3>
              <ul>
                <li>100% ręczne rzemiosło</li>
                <li>Materiały premium pozyskane etycznie</li>
                <li>Unikalny design - jeden egzemplarz</li>
                <li>Trwała konstrukcja do codziennego użytku</li>
                <li>Unikalne detałe rzemieślnicze</li>
              </ul>
            </div>

            <div className="detail-actions">
              <button className="btn-add-large" onClick={handleAddToCart}>
                Dodaj do koszyka — {product.price} zł
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom View */}
      {isFullscreen && (
        <>
          <div className="fullscreen-overlay" onClick={closeFullscreen} />
          <div className="fullscreen-zoom">
            <button className="fullscreen-close" onClick={closeFullscreen}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            <div className="zoom-controls">
              <button className="zoom-btn" onClick={zoomOut} disabled={scale <= 1}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <span className="zoom-level">{Math.round(scale * 100)}%</span>
              <button className="zoom-btn" onClick={zoomIn} disabled={scale >= 4}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <div 
              className="fullscreen-image"
              onTouchStart={handleFullscreenTouchStart}
              onTouchMove={handleFullscreenTouchMove}
              onTouchEnd={handleFullscreenTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{ 
                transform: `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)`,
                cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
              }}
            >
              <div dangerouslySetInnerHTML={{ __html: product.images[currentImage] }} />
            </div>

            <div className="mobile-zoom-hint">
              Uszczypnij aby powiększyć
            </div>

            <div className="fullscreen-nav">
              <button 
                className="fullscreen-nav-btn prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImage(Math.max(0, currentImage - 1));
                }}
                disabled={currentImage === 0}
              >
                ‹
              </button>
              <span className="fullscreen-counter">
                {currentImage + 1} / {product.images.length}
              </span>
              <button 
                className="fullscreen-nav-btn next"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImage(Math.min(product.images.length - 1, currentImage + 1));
                }}
                disabled={currentImage === product.images.length - 1}
              >
                ›
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
});

ProductDetail.displayName = 'ProductDetail';

export default ProductDetail;