import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiTruck, FiRefreshCw, FiShield } from "react-icons/fi";
import axiosInstance from "../api/axiosInstance";
import ProductCard from "../components/ProductCard";
import { useSelector } from "react-redux";
import heroImage from "../assets/hero.png";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const authenticated = useSelector((s) => s.auth.isAuthenticated);
  useEffect(() => {
    axiosInstance
      .get("/products")
      .then((r) => setProducts(r.data.products || []))
      .catch((e) =>
        setError(
          e.response?.data?.message ||
            "We couldn’t load the collection. Please try again later.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    if (!authenticated) return;
    let active = true;
    axiosInstance
      .get("/analytics/recommendations")
      .then((r) => {
        if (active) setRecommendations(r.data.recommendations || []);
      })
      .catch(() => {
        if (active) setRecommendations([]);
      });
    return () => {
      active = false;
    };
  }, [authenticated]);
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow light-eyebrow">THE EVERYDAY EDIT · EST. 2024</p>
          <h1>
            Thoughtful finds
            <br />
            for <em>better living.</em>
          </h1>
          <p className="hero-description">
            Objects with purpose, made to bring a little more beauty to the
            everyday.
          </p>
          <Link className="button button-light" to="/products">
            Explore the collection <FiArrowUpRight />
          </Link>
          <div className="hero-note">
            <span className="hero-note-line" /> Carefully chosen. Made to last.
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={heroImage}
            alt="A considered collection of everyday essentials"
          />
          <div className="hero-stamp">
            LESS,
            <br />
            BUT
            <br />
            <i>better.</i>
          </div>
        </div>
        <div className="hero-index">
          01 <span /> 03
        </div>
      </section>
      <section className="trust-strip">
        <div>
          <FiTruck />
          <span>
            Complimentary delivery <small>On orders over ₹1,499</small>
          </span>
        </div>
        <div>
          <FiRefreshCw />
          <span>
            Easy returns <small>Within 7 days of delivery</small>
          </span>
        </div>
        <div>
          <FiShield />
          <span>
            Made with care <small>Quality you can count on</small>
          </span>
        </div>
      </section>
      <section className="section-space container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A FEW GOOD THINGS</p>
            <h2>Made for your everyday</h2>
          </div>
          <Link className="text-link" to="/products">
            Shop all products <FiArrowUpRight />
          </Link>
        </div>
        {error ? (
          <div className="alert alert-warning">{error}</div>
        ) : loading ? (
          <div className="loading-state">Finding the good things…</div>
        ) : products.length ? (
          <div className="product-grid">
            {products.slice(0, 4).map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Our shelves are getting ready.</p>
            <Link className="text-link" to="/products">
              Browse the collection <FiArrowUpRight />
            </Link>
          </div>
        )}
      </section>
      <section className="container mood-grid" aria-label="Shop the edit">
        <Link className="mood-card" to="/products" style={{ "--mood-image": "url(/products/anc-headphones.jpg)" }} aria-label="Shop audio products">
          <p className="eyebrow">FOCUS ON WHAT MOVES YOU</p>
          <h3>Find your quiet.</h3>
          <span>Explore audio <FiArrowUpRight /></span>
        </Link>
        <Link className="mood-card" to="/products" style={{ "--mood-image": "url(/products/rog-strix-g615lw.webp)" }} aria-label="Shop gaming laptops">
          <p className="eyebrow">BUILT FOR THE NEXT LEVEL</p>
          <h3>ROG Strix G615LW.</h3>
          <span>Explore gaming <FiArrowUpRight /></span>
        </Link>
      </section>
      {authenticated && recommendations.length > 0 && (
        <section className="container section-space">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CHOSEN FOR YOU</p>
              <h2>A few you might like</h2>
            </div>
          </div>
          <div className="product-grid">
            {recommendations.slice(0, 4).map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        </section>
      )}
      <section className="story-band">
        <div className="story-number">01 / OUR APPROACH</div>
        <div>
          <p className="eyebrow light-eyebrow">BUY LESS. CHOOSE WELL.</p>
          <h2>
            Good design should
            <br />
            feel like <em>coming home.</em>
          </h2>
        </div>
        <Link to="/contact" className="button button-outline">
          Get to know us <FiArrowUpRight />
        </Link>
      </section>
    </>
  );
}
