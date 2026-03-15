import React from "react";

const Section = () => {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2 style={{ fontSize: "28px", fontWeight: "bold" }}>
        Furniture Categories
      </h2>

      <p style={{ marginTop: "10px", color: "#555" }}>
        Explore our collection of Sofas, Beds, Tables and Chairs
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ padding: "20px", border: "1px solid #ddd" }}>Sofa</div>
        <div style={{ padding: "20px", border: "1px solid #ddd" }}>Table</div>
        <div style={{ padding: "20px", border: "1px solid #ddd" }}>Bed</div>
        <div style={{ padding: "20px", border: "1px solid #ddd" }}>Chair</div>
      </div>
    </div>
  );
};

export default Section;