import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-brand-name">Nails By Bbl</span>
          <div className="footer-address">
            <p><strong>Address:</strong></p>
            <p>Cabiao, Nueva Ecija</p>
          </div>
        </div>
        <div className="footer-contacts">
          <p><strong>Contacts:</strong></p>
          <p>+93 912 345 6789</p>
          <p>nailsbybbl@gmail.com</p>
        </div>
        <div className="footer-social">
          <p><strong>Find us:</strong></p>
          <div className="footer-social-icons">
            <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-0f79909f89370eb4.png" alt="Facebook" />
            <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-fa807491a232ac1a.png" alt="Instagram" />
            <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-a7aa567c4c45d970.png" alt="X" />
            <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-ddf749409843b131.png" alt="TikTok" />
          </div>
        </div>
      </div>
      <div className="footer-divider" />
      <div className="footer-bottom">
        <span className="footer-copyright">Nail Art Studio</span>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookies Settings</a>
        </div>
      </div>
    </footer>
  );
}
