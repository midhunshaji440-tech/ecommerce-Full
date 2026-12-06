import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-inner">
          <div>
            <a className="footer-brand" href="/">
              Serein<span>.</span>
            </a>
            <p>Thoughtful finds for better living.</p>
          </div>
          <nav className="footer-links">
            <a href="/products">Shop</a>
            <a href="/contact">Contact</a>
            <a href="/orders">My orders</a>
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
