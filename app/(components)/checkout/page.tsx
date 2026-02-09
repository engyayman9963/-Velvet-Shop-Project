"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Link from "next/link";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCart, CartData } from "@/app/Api/cart.api";
import { createCashOrder, createCheckoutSession } from "@/app/Api/orders.api";

const checkoutSchema = z.object({
  details: z
    .string()
    .min(10, "Please enter the full address with all necessary details"),
  city: z.string().min(2, "Please enter your city"),
  phone: z.string().min(10, "Please check and enter a valid phone number"),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");

  const getStoredToken = () => {
    if (typeof window === "undefined") return undefined;
    return (
      localStorage.getItem("token") ??
      localStorage.getItem("userToken") ??
      undefined
    );
  };

  const token = session?.user?.token ?? getStoredToken();

  const form = useForm<CheckoutFormData>({
    defaultValues: {
      details: "",
      city: "",
      phone: "",
    },
    resolver: zodResolver(checkoutSchema),
  });

  useEffect(() => {
    const fetchCart = async () => {
      if (status === "loading") return;

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const data = await getCart(token);
        if (!data || data.products.length === 0) {
          router.push("/Cart");
          return;
        }
        setCart(data);
      } catch {
        router.push("/Cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [token, status, router]);

  const handleSubmit = async (values: CheckoutFormData) => {
    if (!cart || !token) return;

    setSubmitting(true);

    try {
      if (paymentMethod === "cash") {
        await createCashOrder(cart._id, values, token);
        toast.success("Your order has been placed successfully");
        router.push("/orders");
      } else {
        const result = await createCheckoutSession(cart._id, values, token);
        if (result?.session?.url) {
          window.location.href = result.session.url;
        } else {
          throw new Error("Unable to create checkout session");
        }
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to place order");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || status === "loading") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 bg-gray-200 rounded" />
          <div className="bg-white rounded-2xl border p-6 space-y-4">
            <div className="h-4 w-32 bg-gray-200 rounded" />
            <div className="h-12 w-full bg-gray-200 rounded" />
            <div className="h-4 w-32 bg-gray-200 rounded" />
            <div className="h-12 w-full bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!cart) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10 text-center">
        <p>Your cart is empty.</p>
        <Link
          href="/Products"
          className="btn mt-4 bg-black text-white rounded-full"
        >
          Browse Products
        </Link>
      </div>
    );
  }

 return (
  <div className="max-w-4xl mx-auto px-4 py-12">
    <h1 className="text-3xl font-extrabold mb-8 text-center text-gray-800">
      Complete Your Order
    </h1>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-white rounded-3xl border border-rose-100 p-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">
            Delivery Information
          </h2>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-5"
            >
              <FormField
                control={form.control}
                name="details"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-600">
                      Address
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Street name, building, apartment"
                        className="rounded-xl border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-600">
                      City
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Cairo, Giza..."
                        className="rounded-xl border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-600">
                      Phone Number
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="01xxxxxxxxx"
                        className="rounded-xl border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="pt-6 border-t border-rose-100">
                <h3 className="font-semibold mb-4 text-gray-800">
                  Payment Method
                </h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`flex-1 p-5 rounded-2xl border-2 transition ${
                      paymentMethod === "cash"
                        ? "border-rose-400 bg-rose-50"
                        : "border-gray-200 hover:border-rose-300"
                    }`}
                  >
                    <i className="fa-solid fa-truck-fast text-2xl mb-2 text-rose-500" />
                    <p className="font-medium text-gray-800">
                      Cash on Delivery
                    </p>
                    <p className="text-xs text-gray-500">
                      Pay when you receive your order
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("online")}
                    className={`flex-1 p-5 rounded-2xl border-2 transition ${
                      paymentMethod === "online"
                        ? "border-rose-400 bg-rose-50"
                        : "border-gray-200 hover:border-rose-300"
                    }`}
                  >
                    <i className="fa-solid fa-credit-card text-2xl mb-2 text-rose-500" />
                    <p className="font-medium text-gray-800">
                      Online Payment
                    </p>
                    <p className="text-xs text-gray-500">
                      Visa & Mastercard
                    </p>
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-12 rounded-xl text-base font-semibold
                  bg-linear-to-r from-rose-500 to-pink-500
                  hover:opacity-90 transition mt-6"
              >
                {submitting
                  ? "Processing..."
                  : paymentMethod === "cash"
                  ? "Confirm Order"
                  : "Continue to Payment"}
              </Button>
            </form>
          </Form>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-rose-100 p-6 shadow-sm h-fit sticky top-24">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          Order Summary
        </h2>

        <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
          {cart.products.map((item) => (
            <div key={item._id} className="flex gap-3">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                <Image
                  src={item.product.imageCover}
                  alt={item.product.title}
                  width={200}
                  height={200}
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium line-clamp-1 text-gray-800">
                  {item.product.title}
                </p>
                <p className="text-xs text-gray-500">
                  {item.count} × EGP {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-rose-100 mt-6 pt-4 space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>EGP {cart.totalCartPrice}.00</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-700">Delivery</span>
            <span className="text-rose-600 font-medium">Free</span>
          </div>
          <div className="flex justify-between font-bold text-lg pt-3 border-t border-rose-100">
            <span>Total</span>
            <span>EGP {cart.totalCartPrice}.00</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

}
