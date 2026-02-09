"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { getUserOrders, Order } from "@/app/Api/orders.api";
import { jwtDecode } from "jwt-decode";

export default function Orders() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getStoredToken = () => {
    if (typeof window === "undefined") return undefined;
    return (
      localStorage.getItem("token") ??
      localStorage.getItem("userToken") ??
      undefined
    );
  };

  useEffect(() => {
    const fetchOrders = async () => {
      if (status === "loading") return;

      const token = session?.user?.token ?? getStoredToken();

      if (!token) {
        setError("Please sign in to view your order history.");
        setLoading(false);
        return;
      }

      try {
        const decoded: { id: string } = jwtDecode(token);
        const userId = decoded.id;

        const data = await getUserOrders(userId, token);
        setOrders(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Oops! We couldn’t load your orders.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session?.user?.token, status]);

  if (loading || status === "loading") {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="h-8 w-40 bg-gray-200 rounded mb-6 animate-pulse" />
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border p-6 animate-pulse"
            >
              <div className="space-y-3">
                <div className="h-4 w-32 bg-gray-200 rounded" />
                <div className="h-3 w-48 bg-gray-200 rounded" />
                <div className="h-3 w-24 bg-gray-200 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
              <i className="fa-solid fa-circle-exclamation text-red-600" />
            </div>
            <div className="flex-1">
              <h1 className="text-lg font-semibold text-gray-900">
                Your Orders
              </h1>
              <p className="mt-1 text-sm text-red-600 font-medium">{error}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {error.toLowerCase().includes("log in") && (
                  <Link
                    href="/login"
                    className="btn btn-sm rounded-full bg-black text-white hover:bg-gray-900"
                  >
                    Return to Sign In
                  </Link>
                )}
                <Link
                  href="/Products"
                  className="btn btn-sm btn-outline rounded-full"
                >
                  Browse products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center">
            <i className="fa-solid fa-box text-2xl text-gray-400" />
          </div>
          <h1 className="mt-4 text-xl font-semibold text-gray-900">
            Your order history is empty.
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            No orders found. Explore products and start shopping!
          </p>
          <div className="mt-6">
            <Link
              href="/Products"
              className="btn rounded-full bg-black text-white hover:bg-gray-900"
            >
              View Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

 return (
  <div className="max-w-6xl mx-auto px-4 py-12">
    <h1 className="text-3xl font-bold mb-8 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
      Order History
    </h1>

    <div className="space-y-5">
      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white rounded-3xl border border-gray-100 p-6 shadow-md hover:shadow-xl transition"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Order #{order._id.slice(-8).toUpperCase()}
              </p>
              <p className="text-xs text-gray-400">
                {formatDate(order.createdAt)}
              </p>
            </div>

            <div className="flex gap-2">
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                  order.isPaid
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {order.isPaid ? "Payment Complete" : "Awaiting Payment"}
              </span>

              <span
                className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                  order.isDelivered
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {order.isDelivered ? "Delivered" : "Processing"}
              </span>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {order.cartItems.map((item, idx) => (
              <div
                key={idx}
                className="shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-gray-100"
              >
                <Image
                  src={item.product.imageCover}
                  alt={item.product.title}
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                  priority
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
            <div className="text-sm text-gray-600 flex items-center gap-1">
              <i className="fa-solid fa-location-dot text-purple-500" />
              {order.shippingAddress?.city || "Unknown location"}
            </div>
            <div className="text-lg font-bold text-gray-900">
              EGP {order.totalOrderPrice}.00
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

}
