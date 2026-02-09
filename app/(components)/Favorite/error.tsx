
"use client";

import Link from "next/link";
export default function Error() {
  return (
  <div className="h-[calc(100vh-64px)] flex items-center justify-center
    bg-linear-to-br from-rose-50 via-pink-50 to-fuchsia-50 px-4">

    <div className="max-w-md w-full bg-white/80 backdrop-blur
      rounded-3xl p-10 text-center shadow-xl">

      <div className="text-6xl font-extrabold text-rose-500 mb-4">
        Oops…
      </div>

      <h1 className="text-2xl font-semibold text-gray-800 mb-3">
        Something went wrong
      </h1>

      <p className="text-gray-500 text-sm leading-relaxed mb-8">
        Don’t worry, this happens sometimes.  
        You can try again or return to the home page.
      </p>

      <div className="flex gap-4 justify-center">
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2.5 rounded-full
            bg-rose-500 text-white text-sm font-medium
            hover:bg-rose-600 transition"
        >
          Try Again
        </button>

        <Link
          href="/"
          className="px-6 py-2.5 rounded-full
            border border-rose-300 text-sm font-medium text-rose-600
            hover:bg-rose-50 transition"
        >
          Back Home
        </Link>
      </div>
    </div>
  </div>
);
}
