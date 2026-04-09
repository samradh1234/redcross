import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { Moon, Sun } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  // ... (sync state)
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false); // ✅ For mobile menu
  const navItems = ["home", "about", "branches", "gallery", "contact"];

  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('frontendDarkMode') === 'true');
  const [isAdmin, setIsAdmin] = useState(!!localStorage.getItem('adminToken'));
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('adminToken') || !!localStorage.getItem('userToken'));

  useEffect(() => {
    // Sync auth state
    const adminToken = localStorage.getItem('adminToken');
    const userToken = localStorage.getItem('userToken');
    setIsAdmin(!!adminToken);
    setIsLoggedIn(!!adminToken || !!userToken);
  }, [menuOpen]); // Re-check when menu opens or on mount

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userToken');
    setIsAdmin(false);
    setIsLoggedIn(false);
    setMenuOpen(false);
    window.location.href = '/';
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem('frontendDarkMode', isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((id) => document.getElementById(id));
      const scrollPos = window.scrollY + 150;

      for (let section of sections) {
        if (section) {
          if (
            scrollPos >= section.offsetTop &&
            scrollPos < section.offsetTop + section.offsetHeight
          ) {
            setActive(section.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Smooth Scroll with navbar height
  const handleSmoothScroll = (id) => {
    const section = document.getElementById(id);
    const navbar = document.querySelector("nav");

    if (section && navbar) {
      const navbarHeight = navbar.offsetHeight;
      const y =
        section.getBoundingClientRect().top +
        window.pageYOffset -
        navbarHeight;

      window.scrollTo({ top: y, behavior: "smooth" });
      setMenuOpen(false); // close menu after clicking (mobile)
    }
  };

  return (
    <nav className="bg-gradient-to-r from-yellow-600 to-red-700 text-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-2">
        {/* Logo */}
        <Link
          to="/"
          onClick={(e) => {
            if (isHomePage) {
              e.preventDefault();
              handleSmoothScroll("home");
            }
          }}
          className="flex items-center gap-2 font-bold text-lg cursor-pointer"
        >
          <img
            src={logo}
            alt="Youth Red Cross Logo"
            className="w-8 h-8 rounded-full"
          />
          Youth Red Cross
        </Link>

        {/* Desktop Nav links */}
        <ul className="hidden md:flex gap-6 uppercase font-medium text-sm items-center">
          {navItems.map((item) => (
            <li key={item}>
              {isHomePage ? (
                <a
                  href={`#${item}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSmoothScroll(item);
                  }}
                  className={`cursor-pointer transition ${active === item
                    ? "underline underline-offset-4 font-semibold text-yellow-200"
                    : "hover:text-yellow-200"
                    }`}
                >
                  {item}
                </a>
              ) : (
                <Link
                  to={item === "home" ? "/" : `/#${item}`}
                  className="cursor-pointer transition hover:text-yellow-200"
                >
                  {item}
                </Link>
              )}
            </li>
          ))}
          <li>
            <Link
              to="/notices"
              className={`cursor-pointer transition ${location.pathname === '/notices' ? "underline underline-offset-4 font-semibold text-yellow-200" : "hover:text-yellow-200"}`}
            >
              NOTICES
            </Link>
          </li>
          <li>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="cursor-pointer transition hover:text-yellow-200 flex items-center"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </li>
          {isAdmin && (
            <li>
              <Link to="/admin/dashboard" className="cursor-pointer transition hover:text-yellow-200 font-bold bg-white/20 px-4 py-2 rounded-md">
                DASHBOARD
              </Link>
            </li>
          )}
          <li>
            {isLoggedIn ? (
              <button onClick={handleLogout} className="cursor-pointer transition hover:text-yellow-200 font-bold px-4 py-2 border border-white/40 rounded-md">
                LOGOUT
              </button>
            ) : (
              <Link to="/login" className="cursor-pointer transition hover:text-yellow-200 font-bold px-4 py-2">
                SIGN IN
              </Link>
            )}
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-gradient-to-r from-yellow-600 to-red-700 px-4 pb-4">
          <ul className="flex flex-col gap-4 uppercase font-medium text-sm">
            {navItems.map((item) => (
              <li key={item}>
                {isHomePage ? (
                  <a
                    href={`#${item}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSmoothScroll(item);
                    }}
                    className={`block cursor-pointer transition ${active === item
                        ? "underline underline-offset-4 font-semibold text-yellow-200"
                        : "hover:text-yellow-200"
                      }`}
                  >
                    {item}
                  </a>
                ) : (
                  <Link
                    to={item === "home" ? "/" : `/#${item}`}
                    onClick={() => setMenuOpen(false)}
                    className="block cursor-pointer transition hover:text-yellow-200"
                  >
                    {item}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link
                to="/notices"
                onClick={() => setMenuOpen(false)}
                className={`block cursor-pointer transition ${location.pathname === '/notices' ? "underline underline-offset-4 font-semibold text-yellow-200" : "hover:text-yellow-200"}`}
              >
                NOTICES
              </Link>
            </li>
            <li className="flex gap-4 border-t border-white/20 pt-4">
              <button
                onClick={() => {
                  setIsDarkMode(!isDarkMode);
                  setMenuOpen(false);
                }}
                className="cursor-pointer transition hover:text-yellow-200 flex items-center font-bold"
              >
                {isDarkMode ? <><Sun size={18} className="mr-2" /> Light Mode</> : <><Moon size={18} className="mr-2" /> Dark Mode</>}
              </button>
            </li>
            <li className="flex flex-col gap-4 border-t border-white/20 pt-4 mt-2">
              {isAdmin && (
                <Link to="/admin/dashboard" onClick={() => setMenuOpen(false)} className="block cursor-pointer transition hover:text-yellow-200 font-bold">
                  DASHBOARD
                </Link>
              )}
              {isLoggedIn ? (
                <button onClick={handleLogout} className="text-left cursor-pointer transition hover:text-yellow-200 font-bold">
                  LOGOUT
                </button>
              ) : (
                <Link to="/login" onClick={() => setMenuOpen(false)} className="block cursor-pointer transition hover:text-yellow-200 font-bold">
                  SIGN IN
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
