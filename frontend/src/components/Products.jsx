import ProductCard from "./ProductCard";

const Products = ({ products }) => {
  return (
    <div className="grid grid-cols-4 gap-4 p-6">
      {products.map((item) => (
        <ProductCard key={item._id} product={item} />
      ))}
    </div>
  );
};

export default Products;