"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { getCart } from "@/app/Api/cart.api";

export default function Navbar() {
  const { data: session, status } = useSession();
  const path = usePathname();
  const [hasLocalUser, setHasLocalUser] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const getStoredToken = () => {
    if (typeof window === "undefined") return undefined;
    return (
      localStorage.getItem("token") ??
      localStorage.getItem("userToken") ??
      undefined
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const check = () => setHasLocalUser(!!localStorage.getItem("user"));
    check();
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "user" || e.key === null) check();
    };
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const fetchCartCount = async () => {
      if (status === "loading") return;

      const token = session?.user?.token ?? getStoredToken();
      if (!token) {
        setCartCount(0);
        return;
      }

      try {
        const cart = await getCart(token);
        if (cart?.products) {
          const count = cart.products.reduce((sum, item) => sum + item.count, 0);
          setCartCount(count);
        } else {
          setCartCount(0);
        }
      } catch {
        setCartCount(0);
      }
    };

    fetchCartCount();

    const interval = setInterval(fetchCartCount, 30000);
    return () => clearInterval(interval);
  }, [session?.user?.token, status, path]);

  const isLoggedIn = !!(session?.user || hasLocalUser);

  const isActive = (route: string) => {
    if (route === "/") return path === "/";
    return path.startsWith(route);
  };

  const handleLogout = () => {
    const prefixes = ["user", "auth", "token", "favorite"];

    Object.keys(localStorage).forEach((key) => {
      if (prefixes.some((prefix) => key.startsWith(prefix))) {
        localStorage.removeItem(key);
      }
    });
    setHasLocalUser(false);
    setCartCount(0);
    signOut({ callbackUrl: "/" });
  };

  const navLinks = [
    { href: "/Products", label: "Products" },
    { href: "/brands", label: "Brands" },
    { href: "/Categories", label: "Categories" },
  ];

return (
  <nav
    className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled
        ? "bg-rose-50 shadow-md"
        : "bg-rose-50/80 backdrop-blur-lg"
    }`}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">

        
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="bg-linear-to-br from-pink-500 to-rose-500 text-white w-11 h-11 flex items-center justify-center rounded-xl shadow-md group-hover:scale-105 transition">
            <span className="text-xl font-extrabold">V</span>
          </div>
          <span className="text-2xl font-extrabold text-rose-600 hidden sm:block">
            Velvet Shop
          </span>
        </Link>


        <div className="hidden lg:flex items-center gap-1 bg-white/70 backdrop-blur rounded-full p-1 shadow-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 focus:outline-none
                ${
                  isActive(link.href)
                    ? "bg-linear-to-r from-pink-500 to-rose-500 text-white shadow-md"
                    : "text-rose-600 hover:bg-pink-100 hover:scale-105"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

      
        <div className="flex items-center gap-2.5">

          {isLoggedIn && (
            <div className="flex items-center gap-1">

              <Link
                href="/Favorite"
                className={`w-11 h-11 rounded-full flex items-center justify-center transition focus:outline-none
                  ${
                    isActive("/Favorite")
                      ? "bg-pink-200 text-pink-700"
                      : "text-rose-500 hover:bg-pink-100"
                  }`}
              >
                <i className="fa-solid fa-heart text-lg" />
              </Link>

              <Link
                href="/Cart"
                className={`relative w-11 h-11 rounded-full flex items-center justify-center transition focus:outline-none
                  ${
                    isActive("/Cart")
                      ? "bg-linear-to-r from-pink-500 to-rose-500 text-white"
                      : "text-rose-500 hover:bg-pink-100"
                  }`}
              >
                <i className="fa-solid fa-bag-shopping text-lg" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold rounded-full px-1 border-2 border-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
            </div>
          )}

          
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition focus:outline-none
                ${
                  isLoggedIn
                    ? "bg-linear-to-br from-pink-500 to-rose-500 text-white"
                    : "bg-pink-100 text-rose-600 hover:bg-pink-200"
                }`}
            >
              <i className="fa-solid fa-user text-lg" />
            </div>

            <ul className="dropdown-content menu p-2 shadow-xl bg-white rounded-xl w-56 mt-3">
              {isLoggedIn ? (
                <>
                  <li className="px-3 py-2 text-xs font-semibold text-gray-500">
                    {session?.user?.name || "My Account"}
                  </li>

                  <li>
                    <Link href="/orders" className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-pink-50">
                      <i className="fa-solid fa-box w-4" /> My Orders
                    </Link>
                  </li>

                  <li className="border-t mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="flex w-full gap-3 px-3 py-2.5 rounded-lg text-rose-600 hover:bg-rose-50"
                    >
                      <i className="fa-solid fa-arrow-right-from-bracket w-4" />
                      Sign Out
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/login" className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-pink-50">
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link href="/register" className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-pink-50">
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-rose-600 hover:bg-pink-100 focus:outline-none"
          >
            <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"} text-lg`} />
          </button>
        </div>
      </div>
    </div>
  </nav>
);



}
