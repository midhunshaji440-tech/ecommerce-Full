import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-inner">
          <div>
            <Link className="footer-brand" to="/">
              Serein<span>.</span>
            </Link>
            <p>Thoughtful finds for better living.</p>
          </div>

          <nav className="footer-links">
            <Link to="/products">Shop</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/orders">My orders</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Serein. Considered living, every day.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;