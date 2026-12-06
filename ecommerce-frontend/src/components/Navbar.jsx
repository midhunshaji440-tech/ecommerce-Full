import { Link, NavLink, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { FiShoppingBag, FiSearch, FiUser, FiLogOut } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice";

export default function NavigationBar() {
  const { user, isAuthenticated } = useSelector((s) => s.auth);
  const count = useSelector((s) =>
    s.cart.items.reduce((n, item) => n + item.quantity, 0),
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch(logout());
    navigate("/");
  };
  return (
    <Navbar expand="lg" className="site-nav sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-mark">
          <span className="brand-icon">S</span> Serein
          <span className="brand-period">.</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="shop-nav" />
        <Navbar.Collapse id="shop-nav">
          <Nav className="mx-auto nav-links">
            <Nav.Link as={NavLink} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/products">
              Shop
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact">
              Contact
            </Nav.Link>
            <Nav.Link as={NavLink} to="/orders">
              My orders
            </Nav.Link>
            <Nav.Link as={NavLink} to="/cart">
              Shopping bag
            </Nav.Link>
            {!isAuthenticated && (
              <>
                <Nav.Link as={NavLink} to="/login">
                  Sign in
                </Nav.Link>
                <Nav.Link as={NavLink} to="/register">
                  Create account
                </Nav.Link>
              </>
            )}
          </Nav>
          <div className="nav-actions">
            <Link
              aria-label="Search products"
              className="icon-link"
              to="/products"
            >
              <FiSearch />
            </Link>
            <Link
              aria-label="Shopping bag"
              className="icon-link bag-link"
              to="/cart"
            >
              <FiShoppingBag />
              <Badge bg="dark" pill>
                {count}
              </Badge>
            </Link>
            {isAuthenticated ? (
              <>
                <span className="welcome-user">
                  Hi, {user?.name?.split(" ")[0] || "there"}
                </span>
                <button
                  className="icon-link icon-button"
                  aria-label="Log out"
                  onClick={signOut}
                >
                  <FiLogOut />
                </button>
              </>
            ) : (
              <Link aria-label="Sign in" className="icon-link" to="/login">
                <FiUser />
              </Link>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
