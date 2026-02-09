"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import {
  getCart,
  updateCartItemQuantity,
  removeCartItem,
  clearCart,
  CartData,
  CartProduct,
} from "@/app/Api/cart.api";
import Image from "next/image";

export default function Cart() {
  const { data: session, status } = useSession();
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | undefined>(undefined);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [clearingCart, setClearingCart] = useState(false);

  const getStoredToken = () => {
    if (typeof window === "undefined") return undefined;
    return (
      localStorage.getItem("token") ??
      localStorage.getItem("userToken") ??
      undefined
    );
  };

  useEffect(() => {
    let isMounted = true;

    const fetchCart = async () => {
      setLoading(true);
      setError(null);

      if (status === "loading") return;

      if (status === "unauthenticated") {
        if (isMounted) {
          setToken(undefined);
          setCart(null);
          setError("Please log in .");
          setLoading(false);
        }
        return;
      }

      try {
        const storedToken =
          session?.user?.token ?? getStoredToken() ?? undefined;

        if (!storedToken) {
          if (isMounted) {
            setToken(undefined);
            setCart(null);
            setError("Please log in .");
            setLoading(false);
          }
          return;
        }

        const data = await getCart(storedToken);
        if (isMounted) {
          setToken(storedToken);
          setCart(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Unable to load cart");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCart();

    return () => {
      isMounted = false;
    };
  }, [session?.user?.token, status]);

  const handleUpdateQuantity = async (productId: string, newCount: number) => {
    if (!token || newCount < 1) return;

    setUpdatingId(productId);

    try {
      const updatedCart = await updateCartItemQuantity(
        productId,
        newCount,
        token,
      );
      setCart(updatedCart);
      toast.success("Cart updated successful");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to update ");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemoveItem = async (productId: string) => {
    if (!token) return;

    setUpdatingId(productId);

    try {
      const updatedCart = await removeCartItem(productId, token);
      setCart(updatedCart);
      toast.success("Item removed successful");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to remove product",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleClearCart = async () => {
    if (!token) return;

    setClearingCart(true);

    try {
      await clearCart(token);
      setCart(null);
      toast.success("Cart cleared");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to clear");
    } finally {
      setClearingCart(false);
    }
  };

  if (loading || status === "loading") {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-8 w-32 bg-gray-200 rounded-md animate-pulse" />
          <div className="h-10 w-40 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 animate-pulse"
            >
              <div className="w-24 h-24 bg-gray-200 rounded-xl" />
              <div className="flex-1 space-y-3">
                <div className="h-4 w-48 bg-gray-300 rounded" />
                <div className="h-3 w-32 bg-gray-300 rounded" />
                <div className="h-4 w-20 bg-gray-300 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
              <i className="fa-solid fa-circle-exclamation text-red-600" />
            </div>
            <div className="flex-1">
              <h1 className="text-lg font-semibold text-gray-900">Your Cart</h1>
              <p className="mt-1 text-sm text-red-600 font-medium">{error}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {error.toLowerCase().includes("log in") && (
                  <Link
                    href="/login"
                    className="btn btn-sm rounded-full bg-black text-white hover:bg-gray-900"
                  >
                    Please login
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

  if (!cart || cart.products.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center">
            <i className="fa-solid fa-cart-shopping text-2xl text-gray-700" />
          </div>
          <h1 className="mt-4 text-xl font-semibold text-gray-900">
            No product here
          </h1>
          <p className="mt-2 text-sm text-gray-600">Add items to your cart.</p>
          <div className="mt-6">
            <Link
              href="/Products"
              className="btn rounded-full bg-black text-white hover:bg-gray-900"
            >
              Browse products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-linear-to-br from-rose-50 via-pink-50 to-fuchsia-50">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">

     
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-extrabold text-gray-800">
          Your Shopping Bag
        </h1>

        <div className="flex gap-3">
          <button
            onClick={handleClearCart}
            disabled={clearingCart}
            className="px-5 py-2 rounded-full text-sm font-medium
              border border-rose-400 text-rose-600
              hover:bg-rose-500 hover:text-white transition disabled:opacity-50"
          >
            {clearingCart ? "Clearing…" : "Clear All"}
          </button>

          <Link
            href="/Products"
            className="px-5 py-2 rounded-full text-sm font-medium
              border border-gray-300 text-gray-600
              hover:bg-gray-100 transition"
          >
            Keep Shopping
          </Link>
        </div>
      </div>

     
      <div className="space-y-5">
        {cart.products.map((item: CartProduct) => (
          <div
            key={item._id}
            className="bg-white/90 backdrop-blur
              rounded-3xl border border-rose-100 p-5
              shadow-sm hover:shadow-md transition"
          >
            <div className="flex flex-col sm:flex-row gap-5">

             
              <Link href={`/Products/${item.product._id}`}>
                <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden bg-rose-50 shrink-0">
                  <div className="relative w-full h-full">
                    <Image
                      src={item.product.imageCover}
                      alt={item.product.title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                </div>
              </Link>

             
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link href={`/Products/${item.product._id}`}>
                    <h2 className="text-lg font-semibold text-gray-800 hover:underline line-clamp-1">
                      {item.product.title}
                    </h2>
                  </Link>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.product.brand?.name} • {item.product.category?.name}
                  </p>

                  <div className="flex items-center gap-1 mt-2">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <i
                          key={i}
                          className={`fa-solid fa-star text-xs ${
                            i < Math.round(item.product.ratingsAverage)
                              ? "text-rose-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                  </div>
                </div>

               
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        handleUpdateQuantity(item.product._id, item.count - 1)
                      }
                      disabled={updatingId === item.product._id || item.count <= 1}
                      className="w-9 h-9 rounded-full border border-rose-200
                        flex items-center justify-center
                        hover:bg-rose-50 transition disabled:opacity-50"
                    >
                      <i className="fa-solid fa-minus text-xs text-rose-600" />
                    </button>

                    <span className="font-semibold text-gray-800 min-w-6 text-center">
                      {item.count}
                    </span>

                    <button
                      onClick={() =>
                        handleUpdateQuantity(item.product._id, item.count + 1)
                      }
                      disabled={updatingId === item.product._id}
                      className="w-9 h-9 rounded-full border border-rose-200
                        flex items-center justify-center
                        hover:bg-rose-50 transition disabled:opacity-50"
                    >
                      <i className="fa-solid fa-plus text-xs text-rose-600" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-800">
                      EGP {item.price * item.count}.00
                    </span>

                    <button
                      onClick={() => handleRemoveItem(item.product._id)}
                      disabled={updatingId === item.product._id}
                      className="w-9 h-9 rounded-full border border-rose-300
                        flex items-center justify-center
                        text-rose-600 hover:bg-rose-50 transition disabled:opacity-50"
                      title="Remove item"
                    >
                      <i className="fa-solid fa-trash text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      
      <div className="bg-white/90 backdrop-blur rounded-3xl border border-rose-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-semibold text-gray-700">
            Order Total
          </span>
          <span className="text-3xl font-extrabold text-rose-600">
            EGP {cart.totalCartPrice}.00
          </span>
        </div>

        <Link
          href="/checkout"
          className="w-full py-3 rounded-full
            bg-linear-to-r from-rose-500 to-pink-500
            text-white text-sm font-semibold
            hover:opacity-90 transition flex items-center justify-center"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  </div>
);

}
