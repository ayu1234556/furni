import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./store/cartSlice";
import { addToWishlist } from "./store/wishlistSlice";

const ProductSearch = ({ categories }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const dispatch = useDispatch(); 

  useEffect(() => {
    const fetchProducts = async () => {
      let url = `http://localhost:5000/api/products?`;
      if (searchTerm) url += `search=${searchTerm}&`;
      if (selectedCategory) url += `category=${selectedCategory}&`;

      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
    };

    fetchProducts();
  }, [searchTerm, selectedCategory]);

  return (
    <div>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-4 rounded w-1/5"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border p-2 rounded ml-2"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="products-grid grid grid-cols-4 gap-4 mt-4">
        {products.length ? (
          products.map((prod) => (
            <div key={prod._id} className="border p-4 rounded shadow">
              <img
                src={prod.image}
                alt={prod.name}
                className="h-40 w-full object-cover"
              />

              <h3 className="mt-2 font-bold">{prod.name}</h3>
              <p>₹{prod.price}</p>
              <p className="text-gray-500">{prod.category}</p>

              
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => dispatch(addToWishlist(prod))}
                  className="bg-pink-500 text-white px-3 py-1 rounded"
                >
                  ❤️ Wishlist
                </button>

                <button
                  onClick={() => dispatch(addToCart(prod))}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  🛒 Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default ProductSearch;