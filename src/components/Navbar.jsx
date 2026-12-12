import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const links = [
    { to: "/gallery", label: "Gallery" },
    { to: "/achievements", label: "Achievements" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
];

function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setIsOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    const desktopLinkClass = ({ isActive }) =>
        `text-sm font-medium transition-colors ${isActive
            ? "text-indigo-500 dark:text-indigo-400"
            : "text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400"
        }`;

    return (
        <>
            <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
                <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
                    >
                        G-Designer
                    </Link>

                    <div className="hidden md:flex items-center gap-6">
                        {links.map((l) => (
                            <NavLink key={l.to} to={l.to} className={desktopLinkClass}>
                                {l.label}
                            </NavLink>
                        ))}
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:scale-110 active:scale-95 transition-transform"
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                    </div>

                    <div className="flex md:hidden items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:scale-110 active:scale-95 transition-transform"
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                            className="p-2 text-slate-700 dark:text-slate-200"
                        >
                            {isOpen ? <X size={26} /> : <Menu size={26} />}
                        </button>
                    </div>
                </div>
            </nav>

            <div
                className={`fixed inset-0 z-40 bg-white dark:bg-slate-950 flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-300 ${isOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
            >
                {links.map((l) => (
                    <NavLink
                        key={l.to}
                        to={l.to}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            `text-3xl font-bold transition-colors ${isActive
                                ? "text-indigo-500 dark:text-indigo-400"
                                : "text-slate-800 dark:text-slate-100 hover:text-indigo-500"
                            }`
                        }
                    >
                        {l.label}
                    </NavLink>
                ))}
            </div>
        </>
    );
}

export default Navbar;