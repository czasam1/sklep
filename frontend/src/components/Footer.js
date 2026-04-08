import { memo } from 'react';
import './Footer.css';

const Footer = memo(() => {
  return (
    <footer>
      <div className="footer-brand">Straw & Stitch</div>
      <div className="footer-note">Wszystkie produkty są unikalne. Jak się skończy, to się skończy.</div>
      <div className="footer-copy">© 2025</div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;