import { useEffect, useState } from "react";
import { FiSearch, FiSliders } from "react-icons/fi";
import axiosInstance from "../api/axiosInstance";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [price, setPrice] = useState("");
  const [categories, setCategories] = useState([]);
  const [result, setResult] = useState({ key: "", products: [], error: "" });
  const requestKey = JSON.stringify({
    search: search.trim(),
    category,
    sort,
    price,
  });

  useEffect(() => {
    axiosInstance
      .get("/products")
      .then(({ data }) =>
        setCategories([
          ...new Set(
            (data.products || [])
              .map((product) => product.category)
              .filter(Boolean),
          ),
        ]),
      )
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    let active = true;
    const params = {};
    if (search.trim()) params.search = search.trim();
    if (category) params.category = category;
    if (sort) params.sort = sort;
    if (price === "under") params.maxPrice = 1000;
    if (price === "mid") {
      params.minPrice = 1000;
      params.maxPrice = 5000;
    }
    if (price === "over") params.minPrice = 5000;

    axiosInstance
      .get("/products", { params })
      .then(({ data }) => {
        if (active)
          setResult({
            key: requestKey,
            products: data.products || [],
            error: "",
          });
      })
      .catch((error) => {
        if (active)
          setResult({
            key: requestKey,
            products: [],
            error:
              error.response?.data?.message ||
              "We couldn’t load the collection. Please try again later.",
          });
      });
    return () => {
      active = false;
    };
  }, [requestKey, search, category, sort, price]);

  const loading = result.key !== requestKey;
  const products = loading ? [] : result.products;
  const error = loading ? "" : result.error;

  return (
    <div className="container section-space">
      <div className="page-intro">
        <p className="eyebrow">THE SEREIN COLLECTION</p>
        <h1>
          Good things, <em>gathered.</em>
        </h1>
        <p>
          Considered essentials for the spaces and rituals that make a life.
        </p>
      </div>
      <div className="filter-bar">
        <label className="search-field">
          <FiSearch />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search the collection"
            aria-label="Search products"
          />
        </label>
        <label className="select-field">
          <FiSliders />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <select
          className="select-sort"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          aria-label="Sort products"
        >
          <option value="">Sort by</option>
          <option value="newest">Newest</option>
          <option value="lowToHigh">Price: low to high</option>
          <option value="highToLow">Price: high to low</option>
        </select>
        <select
          className="select-sort"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          aria-label="Filter by price"
        >
          <option value="">Any price</option>
          <option value="under">Under ₹1,000</option>
          <option value="mid">₹1,000–₹5,000</option>
          <option value="over">Over ₹5,000</option>
        </select>
      </div>
      <div className="results-line">
        {loading
          ? "Updating collection…"
          : `${products.length} ${products.length === 1 ? "piece" : "pieces"} to discover`}
      </div>
      {error ? (
        <div className="alert alert-warning">{error}</div>
      ) : loading ? (
        <div className="product-grid">
          {[1, 2, 3, 4].map((item) => (
            <div className="skeleton-card" key={item} />
          ))}
        </div>
      ) : products.length ? (
        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <FiSearch />
          <h3>Nothing found just yet</h3>
          <p>Try a different search or clear a filter.</p>
          <button
            className="text-link link-button"
            onClick={() => {
              setSearch("");
              setCategory("");
              setSort("");
              setPrice("");
            }}
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
