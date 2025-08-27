import React, { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";
import SearchBar from "./components/SearchBar";
import ErrorBoundary from "./ErrorBoundary";
import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { fetchUserById } from "./api/users";

const UsersPage = lazy(() => import("./routes/UsersPage"));
const UserModal = lazy(() => import("./components/UserModal"));

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-black text-neutral-900 dark:text-neutral-50">
      <header className="sticky top-0 backdrop-blur bg-white/70 dark:bg-neutral-950/70 border-b dark:border-neutral-800 z-40">
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between gap-4">
          <h1 className="text-lg font-bold">Users Directory</h1>
          <div className="flex items-center gap-3">
            <SearchBar />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-4">
        <ErrorBoundary>
          <Suspense fallback={<div className="p-6">Loading...</div>}>
            <Routes>
              {/* /users shows list, /users/:id shows list + modal */}
              <Route path="/users" element={<UsersPage />}>
                <Route path=":id" element={<UserModalWrapper />} />
              </Route>
              {/* root redirects to /users */}
              <Route path="/" element={<UsersPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <footer className="max-w-6xl mx-auto p-4 text-sm text-neutral-500">
        Built with React, React Router, React Query, Redux Toolkit & Tailwind.
      </footer>
    </div>
  );
}

function UserModalWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["user", id],
    queryFn: () => fetchUserById(id).then((r) => r.data),
    enabled: Boolean(id),
  });

  if (isLoading) return <div>Opening…</div>;
  if (!data) return null;

  return <UserModal user={data} onClose={() => navigate(-1)} />;
}
