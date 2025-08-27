import { createSlice } from "@reduxjs/toolkit";

const savedTheme = (() => {
  try {
    return localStorage.getItem("theme") || "light";
  } catch {
    return "light";
  }
})();

const initialState = {
  search: "",
  page: 1,
  theme: savedTheme,
  infinite: false,
};

const slice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
      try {
        localStorage.setItem("theme", state.theme);
      } catch {}
    },
    setTheme(state, action) {
      state.theme = action.payload;
      try {
        localStorage.setItem("theme", state.theme);
      } catch {}
    },
    setInfinite(state, action) {
      state.infinite = action.payload;
    },
  },
});

export const { setSearch, setPage, toggleTheme, setTheme, setInfinite } =
  slice.actions;
export default slice.reducer;
