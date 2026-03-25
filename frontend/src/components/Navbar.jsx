import { FaShoppingCart, FaSearch, FaUser, FaHeart } from "react-icons/fa";
import furnihaven from "../assets/furnihaven.png";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onSearch, onCartClick }) => {
  const userName = "";
  const [searchTerm, setSearchTerm] = useState("");

  // Redux data
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);


  // Navigation
  const navigate = useNavigate();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch(searchTerm);
    }
  };

  const handleSearchClick = () => {
    onSearch(searchTerm);
  };

  return (
    <div className="w-full bg-[#131921]">
      <div className="flex items-center px-16 h-[220px] text-white">


        {/* Logo (UNCHANGED) */}
        <div className="flex items-center gap-8">
          <div className="w-40 h-40 rounded-full overflow-hidden bg-white flex items-center justify-center">
            <img
              src={furnihaven}
              alt="logo"
              className="w-[150%] h-[160%] object-cover"
            />
          </div>
        </div>

        {/* Search Bar (UNCHANGED) */}
        <div className="flex flex-1 mx-16 justify-center">
          <div className="flex w-[900px] bg-white rounded-lg overflow-hidden">

            <input
              type="text"
              placeholder="Search Furni Haven ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 h-20 px-8 text-2xl text-black outline-none"
            />

            <button
              onClick={handleSearchClick}
              className="px-10 flex items-center justify-center border-l"
            >
              <FaSearch size={40} color="black" />
            </button>

          </div>
        </div>

        {/*  RIGHT SIDE UPDATED */}
        <div className="flex items-center gap-12">

          {/* USER (SAME) */}
          <div className="flex items-center gap-4 cursor-pointer">
            <div className="w-24 h-24 rounded-full bg-[#febd69] flex items-center justify-center">
              <FaUser size={40} color="black" />
            </div>
            <div className="text-2xl font-bold">{userName}</div>
          </div>

          {/*  WISHLIST */}
          <div
            onClick={() => navigate("/wishlist")}
            className="relative cursor-pointer hover:scale-110 transition"
          >
            <FaHeart size={50} color="white" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
              {wishlistItems.length}
            </span>
          </div>

          {/*  CART */}
          <div
            onClick={onCartClick}   
            className="relative cursor-pointer hover:scale-110 transition"
          >
            <FaShoppingCart size={60} color="white" />
            <span className="absolute -top-2 -right-2 bg-green-500 text-xs px-2 rounded-full">
              {cartItems.length}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};


export default Navbar;