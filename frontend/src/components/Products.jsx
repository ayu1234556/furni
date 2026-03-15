function Products({ products }) {

  if (!products || products.length === 0) {
    return <h2 style={{textAlign:"center"}}>No products found</h2>;
  }

  return (

    <div className="grid grid-cols-4 gap-6 p-6">

      {products.map((item) => (

        <div key={item._id} className="border p-4 rounded shadow">

          <img
            src={item.image}
            alt={item.name}
            className="h-40 w-full object-cover"
          />

          <h2 className="font-bold text-lg mt-2">
            {item.name}
          </h2>

          <p>₹ {item.price}</p>

          <p>{item.category}</p>

        </div>

      ))}

    </div>

  );
}

export default Products;