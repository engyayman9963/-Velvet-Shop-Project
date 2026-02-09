"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { getWishlist, deleteWishlistItem } from "@/app/Api/wishlist.api";
import { addToCart } from "@/app/Api/cart.api";

type WishItem = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  brand?: { name: string };
  category?: { name: string };
  ratingsAverage?: number;
  ratingsQuantity?: number;
};

export default function Favorite() {
  const { data: session, status } = useSession();
  const [items, setItems] = useState<WishItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | undefined>(undefined);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [addingToCartId, setAddingToCartId] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  const getStoredToken = () => {
    if (typeof window === "undefined") return undefined;
    return (
      localStorage.getItem("token") ??
      localStorage.getItem("userToken") ??
      undefined
    );
  };

  const favoritesKey = "favoriteIds";

  const setFavoriteIds = (ids: string[]) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(favoritesKey, JSON.stringify(Array.from(new Set(ids))));
  };

  useEffect(() => {
    let isMounted = true;

    const fetchWishlist = async () => {
      setLoading(true);
      setError(null);

      if (status === "loading") return;

      if (status === "unauthenticated") {
        if (isMounted) {
          setToken(undefined);
          setItems([]);
          setError("You need to log in to access your favorites");
          setLoading(false);
          setInitialized(true);
        }
        return;
      }

      try {
        const storedToken =
          session?.user?.token ?? getStoredToken() ?? undefined;

        if (!storedToken) {
          if (isMounted) {
            setToken(undefined);
            setItems([]);
            setError("You need to log in to access your favorites.");
            setLoading(false);
            setInitialized(true);
          }
          return;
        }

        const data = await getWishlist(storedToken);
        if (isMounted) {
          setToken(storedToken);
          setItems(data);
          setFavoriteIds(data.map((x: WishItem) => x._id));
          setInitialized(true);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Unable to load Your favorites"
          );
          setInitialized(true);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchWishlist();

    return () => {
      isMounted = false;
    };
  }, [session?.user?.token, status]);

  const handleRemove = async (id: string) => {
    if (!token) {
      setError("You need to log in to manage favorites.");
      return;
    }

    setRemovingId(id);

    try {
      await deleteWishlistItem(id, token);
      setItems((prev) => {
        const next = prev.filter((item) => item._id !== id);
        setFavoriteIds(next.map((x) => x._id));
        return next;
      });
      toast.success("Successfully product removed from favorites");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not remove product from favorites"
      );
    } finally {
      setRemovingId(null);
    }
  };

  const handleAddToCart = async (id: string) => {
    if (!token) {
      toast.error("You must log in to add to cart");
      return;
    }

    setAddingToCartId(id);

    try {
      await addToCart(id, token);
      toast.success("Great! Product added to your cart");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to add to cart"
      );
    } finally {
      setAddingToCartId(null);
    }
  };

  
  if (loading || status === "loading") {
  return (
  <div className="flex flex-col justify-center items-center h-[calc(100vh-64px)] bg-linear-to-br from-rose-50 via-white to-teal-50">
    
    <div className="relative flex items-center justify-center">
      <div className="w-20 h-20 rounded-full border-4 border-rose-100" />
      <div className="absolute inset-0 w-20 h-20 rounded-full border-4 border-transparent border-t-rose-500 animate-spin" />
      <div className="absolute w-3 h-3 bg-teal-500 rounded-full" />
    </div>

    <p className="mt-6 text-sm font-semibold text-gray-600 tracking-wide animate-pulse">
      Loading, please wait…
    </p>

  </div>
);

  }

  
  if (error) {
  return (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-linear-to-br from-rose-50 via-white to-purple-50 px-4 py-8">
    <div className="bg-white/90 backdrop-blur border border-rose-100 p-8 sm:p-10 rounded-3xl shadow-xl w-full max-w-md text-center">
      
      <div className="w-16 h-16 mx-auto rounded-2xl bg-linear-to-br from-rose-500 to-pink-500 flex items-center justify-center mb-6 shadow-md">
        <i className="fa-solid fa-heart-crack text-2xl text-white" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-800">
        {error.toLowerCase().includes("log in")
          ? "Please Sign In"
          : "Something Went Wrong"}
      </h2>

      <p className="text-gray-500 text-sm sm:text-base mb-8 leading-relaxed">
        {error}
      </p>

      <div className="flex flex-col gap-3">
        {error.toLowerCase().includes("log in") && (
          <Link
            href="/login"
            className="w-full h-12 rounded-xl font-semibold flex items-center justify-center
              bg-linear-to-r from-rose-500 to-pink-500 text-white
              hover:opacity-90 transition"
          >
            Go to Login
          </Link>
        )}

        <Link
          href="/Products"
          className="w-full h-12 rounded-xl font-semibold flex items-center justify-center
            border border-rose-200 text-rose-600
            hover:bg-rose-50 transition"
        >
          Explore Products
        </Link>
      </div>
    </div>
  </div>
);

  }

 
  if (!items.length && initialized) {
  return (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-linear-to-br from-rose-50 via-white to-purple-50 px-4 py-8">
    <div className="bg-white/90 backdrop-blur border border-rose-100 p-8 sm:p-10 rounded-3xl shadow-xl w-full max-w-md text-center">

      <div className="w-20 h-20 mx-auto rounded-2xl bg-linear-to-br from-rose-100 to-pink-100 flex items-center justify-center mb-6">
        <i className="fa-regular fa-heart text-3xl text-rose-400" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-800">
        Your favorites list is empty
      </h2>

      <p className="text-gray-500 text-sm sm:text-base mb-8 leading-relaxed">
        Looks like you haven’t added anything yet.  
        Start exploring and save the items you love ❤️
      </p>

      <Link
        href="/Products"
        className="w-full h-12 rounded-xl font-semibold flex items-center justify-center
          bg-linear-to-r from-rose-500 to-pink-500 text-white
          hover:opacity-90 transition"
      >
        <i className="fa-solid fa-bag-shopping mr-2" />
        Explore Products
      </Link>
    </div>
  </div>
);

  }


 return (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
      <div>
        <h1 className="text-3xl font-bold bg-linear-to-r from-rose-500 to-purple-500 bg-clip-text text-transparent">
          My Wishlist
        </h1>
        <p className="text-gray-500 mt-1">
          {items.length} {items.length === 1 ? "item saved" : "items saved"}
        </p>
      </div>

      <Link
        href="/Products"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium
          bg-linear-to-r from-rose-500 to-pink-500 text-white
          hover:opacity-90 transition"
      >
        <i className="fa-solid fa-heart-circle-plus text-sm" />
        Discover More
      </Link>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {items.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-3xl border border-rose-100 overflow-hidden
            shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
        >
          <Link href={`/Products/${item._id}`}>
            <div className="relative aspect-square overflow-hidden bg-rose-50">
              <Image
                src={item.imageCover}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                width={500}
                height={500}
                priority
              />

              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleRemove(item._id);
                }}
                disabled={removingId === item._id}
                className="absolute top-4 right-4 w-10 h-10 rounded-full
                  bg-white/90 backdrop-blur flex items-center justify-center
                  shadow-lg text-gray-500 hover:bg-rose-50 hover:text-rose-500
                  transition opacity-0 group-hover:opacity-100"
              >
                {removingId === item._id ? (
                  <span className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <i className="fa-solid fa-xmark" />
                )}
              </button>
            </div>
          </Link>

          <div className="p-5">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
              {item.brand?.name || "Brand"}
            </p>

            <Link href={`/Products/${item._id}`}>
              <h3 className="font-semibold text-gray-800 line-clamp-2 hover:text-rose-500 transition">
                {item.title}
              </h3>
            </Link>

            <p className="text-xs text-gray-400 mt-1">
              {item.category?.name || "Category"}
            </p>

            <div className="flex items-center gap-2 mt-3">
              <div className="flex">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <i
                      key={i}
                      className={`fa-solid fa-star text-xs ${
                        i < Math.round(item.ratingsAverage || 4)
                          ? "text-amber-500"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
              </div>
              <span className="text-xs text-gray-600">
                ({item.ratingsQuantity || 0})
              </span>
            </div>

            <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
              <span className="text-lg font-bold text-gray-900">
                EGP {item.price}
              </span>

              <button
                onClick={() => handleAddToCart(item._id)}
                disabled={addingToCartId === item._id}
                className="h-10 px-5 rounded-full text-sm font-medium
                  bg-linear-to-r from-purple-500 to-pink-500 text-white
                  hover:opacity-90 transition flex items-center gap-2
                  disabled:opacity-50"
              >
                {addingToCartId === item._id ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <i className="fa-solid fa-cart-plus text-xs" />
                    Add
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

}
