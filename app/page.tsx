"use client";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();
  const [localUserName] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const userData = localStorage.getItem("user");
    if (!userData) return null;
    try {
      const user = JSON.parse(userData);
      return user?.name || user?.userName || user?.username || null;
    } catch (error) {
      console.error("Error parsing user data:", error);
      return null;
    }
  });

  const displayName = session?.user?.name || localUserName;
return (
  <div className="relative bg-linear-to-br from-[#f7f2f4] via-white to-[#fbeff3] h-[calc(100vh-64px)] flex justify-center items-center">
    <div className="max-w-7xl mx-auto px-6 py-24 text-center">

      {displayName && (
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight mb-4 text-pink-500">
          Welcome back, <span className="text-gray-800">{displayName}</span> ✨
        </h2>
      )}

      <h1
        className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6
        bg-linear-to-r from-pink-500 to-gray-900 bg-clip-text text-transparent pb-2"
      >
        {displayName ? "ENJOY YOUR SHOPPING" : "WELCOME TO VELVET SHOP"}
      </h1>

      <p className="max-w-2xl mx-auto text-gray-600 text-base sm:text-lg mb-10 leading-relaxed">
        Discover elegant fashion pieces, timeless styles, and carefully curated
        collections designed to make you shine.
      </p>

      <div className="flex items-center justify-center gap-4 flex-wrap">
        <Link href="/Products">
          <button
            className="px-10 py-3 rounded-xl bg-black text-white text-sm font-semibold
            hover:bg-gray-900 transition shadow-lg"
          >
            Shop the Collection
          </button>
        </Link>

        <Link href="/Categories">
          <button
            className="px-10 py-3 rounded-xl border border-black text-black text-sm font-semibold
            hover:bg-black hover:text-white transition"
          >
            Explore Categories
          </button>
        </Link>
      </div>

    </div>
  </div>
);


}
