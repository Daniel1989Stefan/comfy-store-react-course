import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./features/cart/cartSlice";
import userReducer from "./features/user/userSlice";

export const store = configureStore({
  reducer: {
    cartState: cartReducer, // cartReducer este conexiunea cu cartSlice.reducer din cartSlice/export default
    userState: userReducer,
  },
});
