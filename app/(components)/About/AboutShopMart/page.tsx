import Link from "next/link";

export default function About() {
return (
  <div className="min-h-screen bg-linear-to-br from-rose-50 via-pink-50 to-fuchsia-50 px-4 py-14">
    <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur p-8 sm:p-12 rounded-2xl shadow-xl space-y-10">

     
      <div className="flex items-center gap-3">
        <div className="bg-linear-to-br from-pink-500 to-rose-600 text-white w-10 h-10 flex items-center justify-center rounded-xl shadow-md">
          <span className="text-lg font-bold">V</span>
        </div>
        <span className="text-2xl font-extrabold tracking-tight text-rose-700">
          Velvet
        </span>
      </div>

     
      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold text-gray-800">
          About Velvet
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Velvet is a modern shopping destination created for those who love
          elegance, quality, and simplicity.  
          We carefully curate products that blend style, comfort, and value —
          all in one seamless experience.
        </p>
      </div>

      
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-rose-700">
          Our Mission
        </h2>
        <p className="text-gray-600 leading-relaxed">
          To deliver a smooth, inspiring shopping journey where every detail
          feels effortless — from browsing to delivery.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-rose-700">
          What We Believe In
        </h2>
        <ul className="space-y-2 text-gray-600">
          <li>• Thoughtfully selected, high-quality products</li>
          <li>• Honest pricing with no surprises</li>
          <li>• Customer care that truly listens</li>
          <li>• Aesthetic experiences, not just products</li>
        </ul>
      </div>

     
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-rose-700">
          Why Velvet?
        </h2>
        <ul className="space-y-2 text-gray-600">
          <li>• Fast & reliable delivery</li>
          <li>• Secure payments</li>
          <li>• Easy & stress-free returns</li>
          <li>• Support that’s always there</li>
        </ul>
      </div>

     
      <div className="pt-6 border-t border-rose-100 space-y-2">
        <h2 className="text-xl font-semibold text-gray-800">
          Get in Touch
        </h2>
        <p className="text-gray-500">
          October City, Egypt
        </p>
        <p className="text-gray-500">
          (+20) 0109 333 3333
        </p>
        <Link
          href="ma      {/* Values */}
ilto:support@velvet.com"
          className="inline-block mt-2 text-rose-600 font-medium hover:underline"
        >
          support@velvet.com
        </Link>
      </div>

    </div>
  </div>
);


}