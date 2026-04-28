import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../store/cartSlice";
import { FaTrash } from "react-icons/fa";

const CartDrawer = ({ isOpen, onClose }) => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <>
      {/* BACKDROP */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={onClose}
        ></div>
      )}

      {/* DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-[400px] bg-white z-50 shadow-lg transform transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">🛒 Cart</h2>
          <button onClick={onClose} className="text-xl">✖</button>
        </div>

        {/* ITEMS */}
        <div className="p-4 overflow-y-auto h-[70%]">
          {items.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                className="flex gap-3 mb-4 border-b pb-3"
              >
                <img
                  src={item.image}
                  className="w-20 h-20 object-cover rounded"
                />

                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p>₹{item.price}</p>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() =>
                        dispatch(decreaseQty(item._id))
                      }
                      className="px-2 bg-gray-300 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQty(item._id))
                      }
                      className="px-2 bg-gray-300 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
  onClick={() => dispatch(removeFromCart(item._id))}
  className="flex items-center gap-1 mt-2 px-3 py-1 text-xs bg-red-100 text-red-600 rounded-full hover:bg-red-500 hover:text-white transition"
>
  <FaTrash />
  Remove
</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 border-t">
          <h2 className="text-lg font-bold mb-2">
            Total: ₹{total}
          </h2>

          <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition">
            Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;