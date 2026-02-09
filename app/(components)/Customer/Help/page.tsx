import Link from "next/link";

export default function HelpCenter() {
return (
  <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-teal-50 px-4 py-12">
    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-10 rounded-3xl shadow-lg space-y-10">
      
      <div className="flex items-center gap-3">
        <span className="bg-linear-to-r from-rose-500 to-teal-500 text-white font-bold w-10 h-10 flex items-center justify-center rounded-xl shadow">
          ?
        </span>
        <span className="text-2xl font-semibold text-rose-600">
          Support Hub
        </span>
      </div>

      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold bg-linear-to-r from-rose-500 to-teal-500 bg-clip-text text-transparent">
          How can we help you?
        </h1>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Find quick answers to your questions about orders, shipping, payments,
          and returns. Our goal is to make your experience smooth and stress-free.
        </p>
      </div>

      <div className="space-y-5">
        <h2 className="text-2xl font-semibold text-gray-800">
          Popular Topics
        </h2>

        <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
          <li className="bg-rose-50 rounded-xl p-4">
            <strong className="text-rose-600">Order Tracking</strong>
            <p className="text-gray-600 mt-1">
              Check the status of your recent orders anytime.
            </p>
            <Link
              href="/Customer/Track"
              className="text-teal-600 font-semibold hover:underline text-sm"
            >
              Track order →
            </Link>
          </li>

          <li className="bg-teal-50 rounded-xl p-4">
            <strong className="text-teal-600">Returns & Refunds</strong>
            <p className="text-gray-600 mt-1">
              Learn how to return products or request a refund.
            </p>
            <Link
              href="/POLICIES/ReturnsExchanges"
              className="text-rose-600 font-semibold hover:underline text-sm"
            >
              View policy →
            </Link>
          </li>

          <li className="bg-rose-50 rounded-xl p-4">
            <strong className="text-rose-600">Shipping Details</strong>
            <p className="text-gray-600 mt-1">
              Delivery options, timelines, and shipping costs.
            </p>
            <Link
              href="/POLICIES/ShippingPolicy"
              className="text-teal-600 font-semibold hover:underline text-sm"
            >
              Shipping info →
            </Link>
          </li>

          <li className="bg-teal-50 rounded-xl p-4">
            <strong className="text-teal-600">Payments</strong>
            <p className="text-gray-600 mt-1">
              Supported payment methods and billing questions.
            </p>
          </li>

          <li className="bg-rose-50 rounded-xl p-4">
            <strong className="text-rose-600">Your Account</strong>
            <p className="text-gray-600 mt-1">
              Manage your profile, password, and login settings.
            </p>
          </li>
        </ul>
      </div>

      <div className="bg-linear-to-r from-rose-500 to-teal-500 rounded-2xl p-6 text-white">
        <h2 className="text-xl font-semibold mb-2">
          Still need help?
        </h2>
        <p className="text-sm sm:text-base opacity-90">
          Contact our support team anytime at{" "}
          <Link
            href="mailto:support@shopmart.com"
            className="font-bold underline"
          >
            support@shopmart.com
          </Link>{" "}
          or call (+20) 01093333333.
        </p>
      </div>

    </div>
  </div>
);


}
