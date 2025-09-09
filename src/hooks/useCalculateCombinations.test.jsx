import { describe, it, expect } from "vitest";
import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { renderHook } from "@testing-library/react";
import globalReducer from "../redux/store/global.slice";
import { useCalculateCombinations } from "./useCalculateCombinations";

const createStore = (preloadedState) =>
  configureStore({
    reducer: { globalSlice: globalReducer },
    preloadedState,
  });

const wrapperWithStore =
  (store) =>
  ({ children }) => <Provider store={store}>{children}</Provider>;

describe("combinationsCount", () => {
  it("should return 0 when k > n", () => {
    const store = createStore({
      globalSlice: { factorialCache: {} },
    });
    const { result } = renderHook(() => useCalculateCombinations(), {
      wrapper: wrapperWithStore(store),
    });
    expect(result.current.combinationsCount(3, 5)).toBe(0);
  });

  it("should return correct conbination counts", () => {
    const store = createStore({
      globalSlice: { factorialCache: {} },
    });
    const { result } = renderHook(() => useCalculateCombinations(), {
      wrapper: wrapperWithStore(store),
    });
    expect(result.current.combinationsCount(5, 2)).toBe(10);
    expect(result.current.combinationsCount(6, 3)).toBe(20);
    expect(result.current.combinationsCount(9, 2)).toBe(36);
  });
});

describe("getIndexCombinations", () => {
  it("should return index combinations based on systemType", () => {
    const store = createStore({
      globalSlice: { systemType: { value: "2/4" } },
    });
    const { result } = renderHook(() => useCalculateCombinations(), {
      wrapper: wrapperWithStore(store),
    });

    const combos = result.current.getIndexCombinations();
    expect(combos).toEqual([
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
      [1, 3],
      [2, 3],
    ]);
  });

});
