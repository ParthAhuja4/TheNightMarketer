import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearch, setPage } from "../store/uiSlice";
import debounce from "lodash.debounce";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function SearchBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const storeSearch = useSelector((s) => s.ui.search);
  const initial = params.get("search") ?? storeSearch ?? "";
  const [value, setValue] = useState(initial);

  // sync store -> url on mount
  useEffect(() => {
    dispatch(setSearch(initial));
    const page = params.get("page") || "1";
    dispatch(setPage(Number(page)));
  }, []);

  // debounce update
  const apply = (v) => {
    setValue(v);
    dispatch(setSearch(v));
    dispatch(setPage(1));
    const q = new URLSearchParams(window.location.search);
    if (v) {
      q.set("search", v);
    } else q.delete("search");
    q.set("page", "1");
    navigate({ pathname: "/users", search: q.toString() }, { replace: true });
  };

  const debounced = useMemo(() => debounce(apply, 300), []);

  useEffect(() => () => debounced.cancel(), [debounced]);

  return (
    <input
      aria-label="Search users"
      placeholder="Search by name or email..."
      defaultValue={value}
      onChange={(e) => debounced(e.target.value)}
      className="w-full md:w-96 px-4 py-2 rounded-2xl border dark:border-neutral-700 shadow"
    />
  );
}
