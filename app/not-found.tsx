
import Link from "next/link";

export default function NotFound() {
 return (
  <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] px-6 text-center bg-linear-to-br from-[#f7f2f4] to-white">
    <div className="bg-white rounded-3xl p-10 max-w-md w-full shadow-lg animate-fadeIn">
      
      <h1 className="text-8xl font-extrabold text-pink-500 mb-4">
        404
      </h1>

      <h2 className="text-2xl font-semibold text-gray-800 mb-3">
        Oops! This page slipped away
      </h2>

      <p className="text-gray-500 mb-8">
        Looks like this page is no longer here.  
        Let’s get you back to something beautiful ✨
      </p>

      <Link
        href="/"
        className="inline-block px-8 py-3 bg-pink-500 text-white font-semibold rounded-xl shadow-md hover:bg-pink-600 transition"
      >
        Back to Velvet Shop
      </Link>
    </div>
  </div>
);

}