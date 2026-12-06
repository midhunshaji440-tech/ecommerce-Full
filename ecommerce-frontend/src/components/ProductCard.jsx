import { Link, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiShoppingBag } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { getProductImage } from "../utils/productImage";

export default function ProductCard({ product, index = 0 }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const addProductToBag = () => {
    dispatch(addToCart(product));
    navigate('/cart');
  };
  return (
    <article className="product-card" style={{ "--card-index": index }}>
      <Link to={`/products/${product._id}`} className="product-image-wrap">
        <img
          src={getProductImage(product)}
          alt={product.name}
          loading="lazy"
        />
        {product.stock <= 0 && <span className="stock-pill">Sold out</span>}
        <span className="quick-view">
          View details <FiArrowUpRight />
        </span>
      </Link>
      <div className="product-info">
        <div>
          <p className="eyebrow">{product.category || "Curated"}</p>
          <Link to={`/products/${product._id}`} className="product-name">
            {product.name}
          </Link>
        </div>
        <strong>₹{Number(product.price || 0).toLocaleString("en-IN")}</strong>
      </div>
      <button
        className="add-button"
        disabled={product.stock <= 0}
        onClick={addProductToBag}
      >
        <FiShoppingBag /> {product.stock <= 0 ? "Unavailable" : "Add to bag"}
      </button>
    </article>
  );
}
