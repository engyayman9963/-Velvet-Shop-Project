import Link from "next/link";

export default function ShippingPolicy() {
return (
  <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-teal-50 px-4 py-12">
    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-2xl border border-gray-100">

      <h1
        className="text-3xl sm:text-4xl font-extrabold mb-10 text-center
        bg-linear-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent"
      >
        Shipping Information
      </h1>

      <div className="space-y-8">

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Processing Your Order
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Orders are prepared with care and usually processed within
            <strong> 1–3 business days</strong>. Please note that processing
            does not include weekends or public holidays.
          </p>
        </section>

        <section className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Delivery Options
          </h2>
          <ul className="space-y-2 text-gray-600 list-disc list-inside">
            <li><strong>Standard Delivery:</strong> 5–7 business days</li>
            <li><strong>Express Delivery:</strong> 2–3 business days</li>
            <li><strong>Next-Day Delivery:</strong> Available in select areas</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Shipping Fees
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Shipping costs are calculated during checkout based on your order
            size, weight, and chosen delivery method. Free standard shipping
            may be available for qualifying orders.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Track Your Shipment
          </h2>
          <p className="text-gray-600 leading-relaxed">
            As soon as your order ships, you’ll receive a confirmation email
            with a tracking number. You can follow your package anytime through
            our{" "}
            <Link
              href="/Customer/Track"
              className="text-teal-600 font-semibold hover:underline"
            >
              tracking page
            </Link>.
          </p>
        </section>

        <section className="bg-teal-50 rounded-2xl p-6 border border-teal-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Need Assistance?
          </h2>
          <p className="text-gray-700 leading-relaxed">
            If you have any questions about shipping, delivery times, or fees,
            our support team is here to help.
          </p>
          <Link
            href="/Customer/Contact"
            className="inline-block mt-3 text-teal-600 font-semibold hover:underline"
          >
            Contact Support →
          </Link>
        </section>

      </div>
    </div>
  </div>
);


}
