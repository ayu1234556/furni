import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import BannerSection from "./components/BannerSection";
import Section from "./components/Section";
import Products from "./components/Products";
import Footer from "./components/Footer";
import WishlistPage from "./components/WishlistPage";
import CartPage from "./components/CartPage";
import CartDrawer from "./components/CartDrawer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { Routes, Route } from "react-router-dom";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  
  const [cartOpen, setCartOpen] = useState(false);

  // categories load
  useEffect(() => {
    fetch("http://localhost:5000/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  // search function
  const handleSearch = async (term) => {
    if (!term) return;

    try {
      const res = await fetch(
        `http://localhost:5000/products?search=${term}`
      );
      const data = await res.json();

      setProducts(data);
      setIsSearching(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>

      
      <Navbar
        onSearch={handleSearch}
        categories={categories}
        onCartClick={() => setCartOpen(true)} 
      />

      {/* ROUTES */}
      <Routes>

        <Route
          path="/"
          element={
            !isSearching ? (
              <>
                <BannerSection />
                <Section />
                <Footer />
              </>
            ) : (
              <Products products={products} />
            )
          }
        />
 <Route path="/login" element={<Login />} />
 <Route path="/signup" element={<Signup />} /> 
        <Route path="/wishlist" element={<WishlistPage />} />

        
        <Route path="/cart" element={<CartPage />} />

      </Routes>

      
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />

    </div>
  );
}

export default App;