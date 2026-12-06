import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import { useDispatch } from "react-redux";
import axiosInstance from "../api/axiosInstance";
import { addToCart } from "../redux/slices/cartSlice";
import { getProductImage } from "../utils/productImage";
export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    axiosInstance
      .get(`/products/${id}`)
      .then((r) => setProduct(r.data.product || r.data))
      .catch((e) =>
        setError(e.response?.data?.message || "This item could not be found."),
      )
      .finally(() => setLoading(false));
  }, [id]);
  if (loading)
    return <div className="container section-space">Loading the details…</div>;
  if (error || !product)
    return (
      <div className="container section-space">
        <p>{error || "This item could not be found."}</p>
        <Link className="text-link" to="/products">
          <FiArrowLeft /> Back to the collection
        </Link>
      </div>
    );
  return (
    <div className="container section-space">
      <Link className="back-link" to="/products">
        <FiArrowLeft /> Back to collection
      </Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={getProductImage(product)} alt={product.name} />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <strong className="detail-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </strong>
          <p className="detail-description">{product.description}</p>
          <p className="availability">
            {product.stock > 0
              ? `${product.stock} available · Ready to ship`
              : "Currently unavailable"}
          </p>
          <button
            className="button button-dark"
            disabled={product.stock <= 0}
            onClick={() => {
              dispatch(addToCart(product));
              navigate("/cart");
            }}
          >
            <FiShoppingBag />
            {product.stock > 0 ? "Add to bag" : "Sold out"}
          </button>
          <div className="detail-note">
            Thoughtfully selected. Packed with care. Delivered to your door.
          </div>
        </div>
      </div>
    </div>
  );
}
