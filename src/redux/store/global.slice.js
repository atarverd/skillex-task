import { createSlice } from "@reduxjs/toolkit";

const globalSlice = createSlice({
  name: "globalSlice",
  initialState: {
    systemType: undefined,
    options: [],
    factorialCache: {},
    totalStake: 100,
    combinationsCount: 0,
  },
  reducers: {
    setSystemType: (state, action) => {
      state.systemType = { ...action.payload };
    },
    setOptions: (state, action) => {
      state.options = [...action.payload];
    },
    setFactorial: (state, action) => {
      const { n, value } = action.payload;
      state.factorialCache[n] = value;
    },
    setTotalStake: (state, action) => {
      state.totalStake = action.payload;
    },
    setCombinationsCount: (state, action) => {
      state.combinationsCount = action.payload;
    },
  },
});

export const {
  setSystemType,
  setOptions,
  setFactorial,
  setTotalStake,
  setCombinationsCount,
} = globalSlice.actions;
export default globalSlice.reducer;
