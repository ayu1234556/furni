import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import BannerSection from "./components/BannerSection";
import Section from "./components/Section";
import Products from "./components/Products";
import Footer from "./components/Footer";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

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
      setIsSearching(true); // 🔥 search mode ON
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>

      {/* Navbar always visible */}
      <Navbar onSearch={handleSearch} categories={categories} />

      {/* Normal Home Page */}
      {!isSearching && (
        <>
          <BannerSection />
          <Section />
          <Footer />
        </>
      )}

      {/* Search Result */}
      {isSearching && <Products products={products} />}

    </div>
  );
}

export default App;