import Link from "next/link";

export default function Footer() {
return (
  <footer className="bg-linear-to-br from-[#f7f2f4] via-white to-[#fbeff3] border-t border-gray-200">
    <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

     
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="bg-black text-white w-12 h-12 flex items-center justify-center rounded-xl shadow-md">
            <span className="text-xl font-bold">V</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-gray-900">
            Velvet Shop
          </span>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed">
          A curated destination for elegant fashion and timeless pieces.
          Designed to elevate your style with every purchase.
        </p>

        <ul className="text-sm text-gray-600 space-y-4">
          <li className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center shrink text-pink-600">
              <i className="fa-solid fa-location-dot text-sm"></i>
            </div>
            <span className="mt-1.5">Cairo, Egypt</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center shrink text-pink-600">
              <i className="fa-solid fa-phone text-sm"></i>
            </div>
            <span>(+20) 0109 333 3333</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center shrink text-pink-600">
              <i className="fa-regular fa-envelope text-sm"></i>
            </div>
            <span>support@velvetshop.com</span>
          </li>
        </ul>
      </div>

    
      <div>
        <h4 className="text-sm font-bold mb-4 mt-4 text-gray-900">SHOP</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li><Link href="/Categories" className="hover:text-pink-500 transition">New Arrivals</Link></li>
          <li><Link href="/Categories" className="hover:text-pink-500 transition">Dresses</Link></li>
          <li><Link href="/Categories" className="hover:text-pink-500 transition">Bags & Accessories</Link></li>
          <li><Link href="/Categories" className="hover:text-pink-500 transition">Shoes</Link></li>
          <li><Link href="/Categories" className="hover:text-pink-500 transition">Sale</Link></li>
        </ul>
      </div>

      
      <div>
        <h4 className="text-sm font-bold mb-4 mt-4 text-gray-900">CUSTOMER CARE</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li><Link href="/Customer/Contact" className="hover:text-pink-500 transition">Contact Us</Link></li>
          <li><Link href="/Customer/Help" className="hover:text-pink-500 transition">Help Center</Link></li>
          <li><Link href="/Customer/Track" className="hover:text-pink-500 transition">Track Order</Link></li>
          <li><Link href="/POLICIES/ReturnsExchanges" className="hover:text-pink-500 transition">Returns</Link></li>
          <li><Link href="/Customer/SizeGuide" className="hover:text-pink-500 transition">Size Guide</Link></li>
        </ul>
      </div>

    
      <div>
        <h4 className="text-sm font-bold mb-4 mt-4 text-gray-900">ABOUT</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li><Link href="/About" className="hover:text-pink-500 transition">Our Story</Link></li>
          <li><Link href="/About" className="hover:text-pink-500 transition">Careers</Link></li>
          <li><Link href="/About" className="hover:text-pink-500 transition">Press</Link></li>
          <li><Link href="/About" className="hover:text-pink-500 transition">Sustainability</Link></li>
        </ul>
      </div>

     
      <div>
        <h4 className="text-sm font-bold mb-4 mt-4 text-gray-900">POLICIES</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li><Link href="/POLICIES/PrivacyPolicy" className="hover:text-pink-500 transition">Privacy Policy</Link></li>
          <li><Link href="/POLICIES/PrivacyPolicy" className="hover:text-pink-500 transition">Terms & Conditions</Link></li>
          <li><Link href="/POLICIES/ShippingPolicy" className="hover:text-pink-500 transition">Shipping</Link></li>
          <li><Link href="/POLICIES/ReturnsExchanges" className="hover:text-pink-500 transition">Returns & Refunds</Link></li>
        </ul>
      </div>

    </div>
  </footer>
);


}