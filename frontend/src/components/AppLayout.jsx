import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea]">
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-neutral-200">
        <Link to="/" className="font-serif font-bold text-lg text-black">
          Art Todo List
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-neutral-600">{user?.userName}</span>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg bg-black text-white px-3 py-1.5 text-sm font-medium hover:bg-neutral-800 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
