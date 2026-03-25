import { createSlice } from "@reduxjs/toolkit";
//load from localStorage
const loadWishlist = () => {
  try {
    const data = localStorage.getItem("wishlist");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};


const saveWishlist = (items) => {
  localStorage.setItem("wishlist", JSON.stringify(items));
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: loadWishlist(),
  },
  reducers: {
    addToWishlist: (state, action) => {
      const exists = state.items.find(
        (item) => item._id === action.payload._id
      );

      if (!exists) {
        state.items.push(action.payload);
        saveWishlist(state.items); 
      }
    },

    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(
        (item) => item._id !== action.payload
      );
      saveWishlist(state.items); 
    },
  },
});

export const { addToWishlist, removeFromWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;