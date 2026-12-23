import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// ✅ سفارش عمده محلی؛ تا بک‌اند سفارش میوه وصل شود
export type FruitOrderLine = {
  id: string;
  kindId: string;
  kindName: string;
  icon: string;
  varietyNote: string;
  kg: number;
  pricePerKg: number;
};

type FruitOrderState = {
  items: FruitOrderLine[];
};

const initialState: FruitOrderState = {
  items: [],
};

const fruitOrderSlice = createSlice({
  name: "fruitOrder",
  initialState,
  reducers: {
    addFruitOrderLine(state, action: PayloadAction<FruitOrderLine>) {
      state.items.push(action.payload);
    },
    removeFruitOrderLine(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearFruitOrder(state) {
      state.items = [];
    },
  },
});

export const { addFruitOrderLine, removeFruitOrderLine, clearFruitOrder } =
  fruitOrderSlice.actions;

export default fruitOrderSlice.reducer;
