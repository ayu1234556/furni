import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../store/wishlistSlice";
import { FaHeart } from "react-icons/fa";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const [added, setAdded] = useState(false);

  const isWishlisted = wishlistItems.find(
    (item) => item._id === product._id
  );

  // SAFE IMAGE
  const imageUrl =
    product?.image || "https://via.placeholder.com/300";

  const handleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const handleCart = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="border p-4 rounded-xl shadow-md hover:shadow-xl transition relative">

      {/* IMAGE */}
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-40 w-full object-cover hover:scale-110 transition duration-300"
        />

        {/* HEART */}
        <div
          onClick={handleWishlist}
          className="absolute top-2 right-2 bg-white p-2 rounded-full shadow cursor-pointer hover:scale-110 transition"
        >
          <FaHeart
            size={20}
            className={`${
              isWishlisted ? "text-red-500" : "text-gray-500"
            }`}
          />
        </div>
      </div>

      {/* INFO */}
      <h2 className="text-lg font-semibold mt-3">
        {product.name}
      </h2>

      <p className="text-gray-600">₹{product.price}</p>

      {/* BUTTON */}
      <button
        onClick={handleCart}
        className={`mt-3 w-full py-2 rounded-lg text-white transition ${
          added
            ? "bg-blue-500"
            : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {added ? "Added ✔" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;