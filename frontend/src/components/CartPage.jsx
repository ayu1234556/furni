import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../store/cartSlice";

const CartPage = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  //  total price
  const total = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">Cart</h1>

      {items.length === 0 ? (
        <h2>No Cart Items</h2>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4">

            {items.map((item) => (
              <div key={item._id} className="border p-4 rounded shadow">

                <img src={item.image} className="h-40 w-full" />
                <h2 className="font-semibold">{item.name}</h2>
                <p>₹{item.price}</p>

                {/*  Quantity */}
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => dispatch(decreaseQty(item._id))}
                    className="px-2 bg-gray-300 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity || 1}</span>

                  <button
                    onClick={() => dispatch(increaseQty(item._id))}
                    className="px-2 bg-gray-300 rounded"
                  >
                    +
                  </button>
                </div>

                {/*  Remove */}
                <button
  onClick={() => dispatch(removeFromCart(item._id))}
  className="mt-3 px-4 py-1 text-sm bg-red-100 text-red-600 rounded-full hover:bg-red-500 hover:text-white hover:scale-105 transition duration-300"
>
  Remove
</button>

              </div>
            ))}

          </div>

          {/*  TOTAL */}
          <h2 className="text-xl font-bold mt-6">
            Total: ₹{total}
          </h2>
        </>
      )}
    </div>
  );
};

export default CartPage;