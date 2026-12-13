import { NavLink } from "react-router";
import { useNavigate } from "react-router";

export const Header = () => {
  return (
    <nav className="bg-[#111111] px-8 py-5 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-[#D4AF65]">My Store</h1>

      <div className="flex items-center gap-8">
        <div className="flex flex-row">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-2 transition ${
                isActive
                  ? "text-[#e7e1d5] font-bold bg-amber-600 py-2 px-6 rounded-lg text-center"
                  : "text-white hover:text-[#D4AF65]"
              }`
            }
          >
            <svg
              className="w-6 h-6 text-[#D4AF65]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {/* path */}
            </svg>
            Home
          </NavLink>
        </div>

        <div className="flex flex-row">
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `flex items-center gap-2 transition ${
                isActive
                  ? "text-[#e7e1d5] font-bold bg-amber-600 py-2 px-6 rounded-lg text-center"
                  : "text-white hover:text-[#D4AF65]"
              }`
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-6 h-6 text-[#D4AF65]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
            Products
          </NavLink>
        </div>

        <div className="flex flex-row">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `flex items-center gap-2 transition ${
                isActive
                  ? "text-[#e7e1d5] font-bold bg-amber-600 py-2 px-6 rounded-lg text-center"
                  : "text-white hover:text-[#D4AF65]"
              }`
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-5 h-5 text-[#D4AF65]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
              />
            </svg>
            Login
          </NavLink>
        </div>

        <NavLink
          to="/notFound"
          className={({ isActive }) =>
            `flex items-center gap-2 transition ${
              isActive
                ? "text-[#e7e1d5] font-bold bg-amber-600 py-2 px-6 rounded-lg text-center"
                : "text-white hover:text-[#D4AF65]"
            }`
          }
        >
          Not Found
        </NavLink>
      </div>
    </nav>
  );
};

export function HeaderMainApp() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      localStorage.removeItem("name");
      localStorage.removeItem("user");
      localStorage.removeItem("profilePicture");

      navigate("/login");
    }
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 transition ${
      isActive
        ? "text-[#e7e1d5] font-bold bg-amber-600 py-2 px-6 rounded-lg"
        : "text-white hover:text-[#D4AF65]"
    }`;

  return (
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
      <h1 className="text-4xl font-bold text-[#D4AF65]">Dashboard</h1>

      <nav>
        <ul className="flex flex-wrap items-center gap-4 md:gap-6">
          <li>
            <NavLink to="/orders" end className={navLinkClass}>
              My Orders
            </NavLink>
          </li>

          <li>
            <NavLink to="/profile" end className={navLinkClass}>
              Profile
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard" end className={navLinkClass}>
              Dashboard
            </NavLink>
          </li>

          <li>
            <button
              onClick={handleLogout}
              className="bg-[#D4AF65] hover:bg-[#B08D45] text-black font-bold px-5 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
