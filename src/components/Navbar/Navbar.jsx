import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaMoon, FaSearch, FaSun, FaTimes } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";
import { ROUTES, STORAGE_KEYS, THEMES } from "../../constants";
import { useShoppingCart } from "../Shop/context/ShoppingCartContext";

const navLinks = [
  { label: "Home", to: ROUTES.home },
  { label: "Shop", to: ROUTES.shop },
  { label: "About", to: ROUTES.about },
];

const readTheme = () => localStorage.getItem(STORAGE_KEYS.theme) || THEMES.light;

const applyTheme = (theme) => {
  const root = document.documentElement;

  root.classList.toggle(THEMES.dark, theme === THEMES.dark);
  root.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEYS.theme, theme);
};

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartQuantity } = useShoppingCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(readTheme);
  const lastScrollYRef = useRef(0);
  const [isNavVisible, setIsNavVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const previousScrollY = lastScrollYRef.current;

      setIsScrolled(currentScrollY > 50);
      setIsNavVisible(currentScrollY < 12 || currentScrollY < previousScrollY);
      lastScrollYRef.current = currentScrollY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsNavVisible(true);
    lastScrollYRef.current = 0;
  }, [location.pathname]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleThemeToggle = () => {
    const nextTheme = theme === THEMES.dark ? THEMES.light : THEMES.dark;
    setTheme(nextTheme);
  };

  const navClass = isScrolled
    ? "border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_88%,transparent)] shadow-[var(--shadow-soft)] backdrop-blur-xl"
    : "border-transparent bg-[var(--color-surface)]";

  const renderLinks = (className = "") => (
    <div className={className}>
      {navLinks.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="rounded-md px-3 py-2 text-sm font-semibold text-[var(--color-text)] transition hover:text-[var(--color-accent)]"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full border-b transition-transform duration-300 ease-out ${navClass} ${
          isNavVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="site-container">
          <div className="flex min-h-20 items-center justify-between gap-3">
            <Link to={ROUTES.home} className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--color-primary)] text-[var(--color-textt-add-tocart)]">
                <IoHome aria-hidden="true" className="text-2xl" />
              </span>
              <span className="leading-tight">
                <span className="block text-base text-[var(--color-textt-logo)]">Maison</span>
                <span className="block text-sm text-[var(--color-accent)]">Elite</span>
              </span>
            </Link>

          {renderLinks("hidden items-center gap-1 lg:flex")}

          <div className="hidden min-w-[240px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 py-2 lg:flex">
            <FaSearch aria-hidden="true" className="mr-2 text-[var(--color-text-muted)]" />
            <input
              type="search"
              placeholder="Search for a product"
              className="w-full bg-transparent text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)]"
              aria-label="Search for a product"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleThemeToggle}
              className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] transition"
              aria-label={theme === THEMES.dark ? "Activer le mode clair" : "Activer le mode sombre"}
            >
              <FaSun
                aria-hidden="true"
                className={`absolute transition duration-300 ${
                  theme === THEMES.dark ? "-translate-y-8 opacity-0" : "translate-y-0 opacity-100"
                }`}
              />
              <FaMoon
                aria-hidden="true"
                className={`absolute transition duration-300 ${
                  theme === THEMES.dark ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => navigate(ROUTES.cart)}
              className="relative grid h-11 w-11 place-items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)] transition hover:text-[var(--color-accent)]"
              aria-label="Open cart"
            >
              <MdOutlineShoppingCart aria-hidden="true" className="text-2xl" />
              {cartQuantity > 0 && (
                <span className="absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-[var(--color-accent)] px-1 text-xs font-bold text-[var(--color-primary-contrast)]">
                  {cartQuantity}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="grid h-11 w-11 place-items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] lg:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="pb-3 lg:hidden">
          <label className="flex min-h-11 items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3">
            <FaSearch aria-hidden="true" className="mr-2 text-[var(--color-text-muted)]" />
            <span className="sr-only">Search for a product</span>
            <input
              type="search"
              placeholder="Search for a product"
              className="w-full bg-transparent text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)]"
            />
          </label>
        </div>

        {isMenuOpen && (
          <div className="border-t border-[var(--color-border)] py-4 lg:hidden">
            {renderLinks("flex flex-col gap-1")}
          </div>
        )}
        </div>

      </nav>
    </>
  );
};

export default Navbar;
