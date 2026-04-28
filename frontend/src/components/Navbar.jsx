import { FaShoppingCart, FaSearch, FaUser, FaHeart } from "react-icons/fa";
import furnihaven from "../assets/furnihaven.png";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

const Navbar = ({ onSearch, onCartClick }) => {
  const userName = localStorage.getItem("userName");
  const [searchTerm, setSearchTerm] = useState("");

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const navigate = useNavigate();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") onSearch(searchTerm);
  };

  const handleSearchClick = () => {
    onSearch(searchTerm);
  };

  const handleLogout = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("isAuth");
    navigate("/login"); // better than reload
  };

  return (
    <div className="w-full bg-[#131921]">
      <div className="flex items-center px-16 h-[220px] text-white">

        {/* Logo */}
        <div className="flex items-center gap-8">
          <div className="w-40 h-40 rounded-full overflow-hidden bg-white flex items-center justify-center">
            <img
              src={furnihaven}
              alt="logo"
              className="w-[150%] h-[160%] object-cover"
            />
          </div>
        </div>

        {/* Search Bar */}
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

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-10">

          {/* ✅ USER + LOGOUT (FIXED STRUCTURE) */}
          <div className="flex items-center gap-3">

            <Link to={userName ? "/profile" : "/login"}>
              <div className="flex items-center gap-3 cursor-pointer hover:scale-110 transition">
                
                <div className="w-20 h-20 rounded-full bg-[#febd69] flex items-center justify-center">
                  <FaUser size={30} color="black" />
                </div>

                <div className="text-xl font-bold bg-white text-black px-3 py-1 rounded">
                  {userName ? userName : "Login"}
                </div>

              </div>
            </Link>

            {/* Logout button */}
            {userName && (
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded text-sm hover:bg-red-600 transition"
              >
                Logout
              </button>
            )}

          </div>

          {/* Wishlist */}
          <div
            onClick={() => navigate("/wishlist")}
            className="relative cursor-pointer hover:scale-110 transition"
          >
            <FaHeart size={40} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
              {wishlistItems.length}
            </span>
          </div>

          {/* Cart */}
          <div
            onClick={onCartClick}
            className="relative cursor-pointer hover:scale-110 transition"
          >
            <FaShoppingCart size={50} />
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