import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/uiSlice";

export default function ThemeToggle() {
  const theme = useSelector((s) => s.ui.theme);
  const dispatch = useDispatch();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => dispatch(toggleTheme())}
      className="px-3 py-2 rounded-2xl border dark:border-neutral-700 shadow text-sm"
    >
      {theme === "dark" ? "Dark" : "Light"}
    </button>
  );
}
