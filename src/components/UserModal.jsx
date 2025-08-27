import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { RemoveScroll } from "react-remove-scroll";

function focusableElements(container) {
  try {
    return container.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
  } catch {
    return [];
  }
}

export default function UserModal({ user, onClose }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
      if (e.key === "Tab") {
        const els = focusableElements(contentRef.current);
        if (els.length === 0) {
          e.preventDefault();
          return;
        }
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const prev = document.activeElement;
    setTimeout(() => {
      const els = focusableElements(contentRef.current);
      if (els.length) els[0].focus();
      else contentRef.current?.focus();
    }, 0);
    return () => prev?.focus?.();
  }, []);

  return createPortal(
    <RemoveScroll>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-modal-title"
        className="fixed inset-0 bg-black/50 backdrop-blur flex items-center justify-center p-4 z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose?.();
        }}
        ref={overlayRef}
      >
        <div
          ref={contentRef}
          tabIndex={-1}
          className="bg-white dark:bg-neutral-900 rounded-2xl max-w-md w-full p-6 shadow-lg outline-none"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 id="user-modal-title" className="text-xl font-semibold">
              User Details
            </h2>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="text-xl"
            >
              ✕
            </button>
          </div>
          {user ? (
            <div className="flex items-center gap-4">
              <img
                src={user.avatar}
                alt={`${user.first_name} ${user.last_name}`}
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <div className="font-semibold">
                  {user.first_name} {user.last_name}
                </div>
                <div className="text-sm text-neutral-500 dark:text-neutral-400">
                  {user.email}
                </div>
              </div>
            </div>
          ) : (
            <div>Loading...</div>
          )}
        </div>
      </div>
    </RemoveScroll>,
    document.body
  );
}
