import Link from "next/link";

export default function ReturnPolicy() {
return (
  <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 px-4 py-12">
    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-2xl border border-gray-100">

      <h1 className="text-3xl sm:text-4xl font-extrabold mb-10 text-center
        bg-linear-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
        Returns & Exchanges
      </h1>

      <section className="space-y-8">

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Hassle-Free Returns
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Your satisfaction matters to us. If something isn’t quite right,
            you can return or exchange your order easily and without stress.
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Return Timeframe
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Items can be returned or exchanged within <strong>30 days</strong> of
            receiving your order.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Eligibility Requirements
          </h2>
          <ul className="space-y-2 text-gray-600 list-disc list-inside">
            <li>Products must be unused and in original condition</li>
            <li>All tags and labels should remain attached</li>
            <li>Items should be returned in original packaging if available</li>
            <li>Certain products may not be eligible for return</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Return Process
          </h2>
          <ol className="space-y-2 text-gray-600 list-decimal list-inside">
            <li>Reach out to our support team with your order number</li>
            <li>Receive your return instructions and shipping label</li>
            <li>Send the item back using the provided label</li>
            <li>Your refund will be issued within 5–7 business days</li>
          </ol>
        </div>

        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Need Help?
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Our support team is always happy to assist you with returns or
            exchanges.
          </p>
          <Link
            href="/Customer/Contact"
            className="inline-block mt-3 text-emerald-600 font-semibold hover:underline"
          >
            Contact Support →
          </Link>
        </div>

      </section>

    </div>
  </div>
);


}
