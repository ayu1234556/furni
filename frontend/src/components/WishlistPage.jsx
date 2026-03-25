import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../store/wishlistSlice";
import Footer from "../components/Footer";

const WishlistPage = () => {
  const items = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">

      {/* MAIN CONTENT */}
      <div className="flex-grow px-6 py-10">

        <h1 className="text-3xl font-bold text-center mb-10">
          ❤️ My Wishlist
        </h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center mt-20">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              className="w-40 opacity-70"
            />
            <p className="text-gray-600 mt-4 text-lg">
              No items in wishlist
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-6 max-w-3xl mx-auto">

            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden flex"
              >
                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-40 w-40 object-cover"
                />

                {/* CONTENT */}
                <div className="p-4 flex flex-col justify-between w-full">
                  <div>
                    <h2 className="font-semibold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-green-600 font-bold text-lg mt-1">
                      ₹{item.price}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      dispatch(removeFromWishlist(item._id))
                    }
                    className="mt-4 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition hover:scale-105 w-fit"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default WishlistPage;