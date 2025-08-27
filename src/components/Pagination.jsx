import React, { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPage } from "../store/uiSlice";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Pagination({ totalPages }) {
  const page = useSelector((s) => s.ui.page);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const pages = useMemo(() => {
    const arr = [];
    for (let i = 1; i <= totalPages; i++) arr.push(i);
    return arr;
  }, [totalPages]);

  const go = (p) => {
    dispatch(setPage(p));
    const q = new URLSearchParams(params);
    q.set("page", String(p));
    navigate({ pathname: "/users", search: q.toString() });
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center gap-2 justify-center mt-6">
      <button
        onClick={() => go(Math.max(1, page - 1))}
        className="px-3 py-1 rounded-full border dark:border-neutral-700 disabled:opacity-50"
        disabled={page === 1}
      >
        Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => go(p)}
          className={`px-3 py-1 rounded-full border dark:border-neutral-700 ${p === page ? "bg-neutral-900 text-white dark:bg-white dark:text-black" : ""}`}
          aria-current={p === page ? "page" : undefined}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => go(Math.min(totalPages, page + 1))}
        className="px-3 py-1 rounded-full border dark:border-neutral-700 disabled:opacity-50"
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}
