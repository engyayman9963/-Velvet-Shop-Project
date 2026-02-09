"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { registerSchema } from "@/app/schema/register.schema";
import axios from "axios";

type RegisterFormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  rePassword: string;
};

export default function Register() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<RegisterFormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const handleRegister = async (values: RegisterFormData) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        values
      );
      if (response.data?.message === "success") {
        toast.success("Account created successfully! Taking you to the login page...");
        form.reset();
        router.push("/login");
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Oops! Registration failed");
      } else {
        toast.error("Oops! Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center 
    bg-linear-to-br from-slate-100 via-white to-emerald-50 px-4 py-10">

    <div
      className="
        bg-white/90 backdrop-blur
        border border-slate-200
        p-8 sm:p-10
        rounded-3xl
        shadow-lg
        hover:shadow-2xl
        transition-shadow duration-500
        w-full max-w-md
      "
    >
     
      <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-slate-900">
        Create Account
      </h2>
      <p className="text-center text-slate-500 mb-8">
        Join us and enjoy a better shopping experience
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleRegister)}
          className="flex flex-col gap-4"
        >
        
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Full Name"
                    className="
                      h-12 rounded-xl
                      border-slate-300
                      focus:border-emerald-500
                      focus:ring-emerald-500
                      transition
                    "
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Email Address"
                    className="
                      h-12 rounded-xl
                      border-slate-300
                      focus:border-emerald-500
                      focus:ring-emerald-500
                      transition
                    "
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
                <FormControl>
                  <Input
                    type="tel"
                    placeholder="Phone Number"
                    className="
                      h-12 rounded-xl
                      border-slate-300
                      focus:border-emerald-500
                      focus:ring-emerald-500
                      transition
                    "
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="
                        h-12 rounded-xl pr-10
                        border-slate-300
                        focus:border-emerald-500
                        focus:ring-emerald-500
                        transition
                      "
                      {...field}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 
                        cursor-pointer text-slate-400 hover:text-slate-700 transition"
                    >
                      <i className={`fa-regular ${showPassword ? "fa-eye" : "fa-eye-slash"}`} />
                    </span>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

         
          <FormField
            control={form.control}
            name="rePassword"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showRePassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      className="
                        h-12 rounded-xl pr-10
                        border-slate-300
                        focus:border-emerald-500
                        focus:ring-emerald-500
                        transition
                      "
                      {...field}
                    />
                    <span
                      onClick={() => setShowRePassword(!showRePassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 
                        cursor-pointer text-slate-400 hover:text-slate-700 transition"
                    >
                      <i className={`fa-regular ${showRePassword ? "fa-eye" : "fa-eye-slash"}`} />
                    </span>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

         
          <Button
            type="submit"
            disabled={loading}
            className="
              w-full h-12 rounded-xl
              bg-emerald-600 text-white font-semibold
              hover:bg-emerald-500
              transition-colors duration-300
              mt-4
            "
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating account...
              </span>
            ) : (
              "Sign Up"
            )}
          </Button>
        </form>
      </Form>

      <p className="text-center text-slate-600 mt-6">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-emerald-600 font-semibold hover:underline"
        >
          Sign In
        </Link>
      </p>
    </div>
  </div>
);


}
