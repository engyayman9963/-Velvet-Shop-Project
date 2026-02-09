"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useSession, signOut } from "next-auth/react";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { changeMyPassword } from "@/app/Api/changePassword.api";

const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(6, " Your Password need 6 or more characters"),
        password: z.string().min(6, "Your Password need 6 or more characters"),
        rePassword: z.string().min(6, "Your Password need 6 or more characters"),
    })
    .refine((data) => data.password === data.rePassword, {
        message: "Passwords must be identical",
        path: ["rePassword"],
    });

type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

export default function ChangePassword() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const [loading, setLoading] = useState(false);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const form = useForm<ChangePasswordFormData>({
        defaultValues: {
            currentPassword: "",
            password: "",
            rePassword: "",
        },
        resolver: zodResolver(changePasswordSchema),
    });

  
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    const handleChangePassword = async (values: ChangePasswordFormData) => {
        if (!session?.user?.token) {
            toast.error("You must be logged in to change your password");
            router.push("/login");
            return;
        }

        setLoading(true);
try {
    await changeMyPassword(values, session.user.token);
    toast.success("Password Updated successfully! Login now.");

    setTimeout(async () => {
        await signOut({ redirect: false });
        router.push("/login");
    }, 1500);
} catch (err) {
    const errorMessage =
        err instanceof Error ? err.message : "Failed to change your password";

    if (errorMessage.includes("incorrect") || errorMessage.includes("wrong")) {
        toast.error("Your password is incorrect. Retry now.");
    } else if (errorMessage.includes("same")) {
        toast.error("Choose a new password different from your current password.");
    } else {
        toast.error(errorMessage);
    }
} finally {
    setLoading(false);
}

    };

   
    if (status === "loading") {
        return (
            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-ping" />
                    <p className="text-gray-600 font-medium">Just Moment...</p>
                </div>
            </div>
        );
    }

   
    if (status === "unauthenticated") {
        return null;
    }

  return (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center 
    bg-linear-to-br from-rose-50 via-pink-50 to-fuchsia-50 px-4 py-10">

    <div className="bg-white/90 backdrop-blur border border-rose-100 
      p-8 sm:p-10 rounded-3xl shadow-xl w-full max-w-md">

    
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-linear-to-br from-rose-500 to-pink-500 
          rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-white text-2xl font-bold">S</span>
        </div>
      </div>

     
      <h2 className="text-3xl font-extrabold mb-2 text-center text-gray-800">
        Change Password
      </h2>
      <p className="text-center text-gray-500 mb-8">
        Choose a strong new password to keep your account safe
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleChangePassword)}
          className="flex flex-col gap-5"
        >

        
          <FormField
            control={form.control}
            name="currentPassword"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <i className="fa-solid fa-lock absolute left-4 top-1/2 
                      -translate-y-1/2 text-rose-400" />
                    <Input
                      type={showCurrentPassword ? "text" : "password"}
                      placeholder="Current password"
                      className="pl-11 pr-11 rounded-xl border-rose-200 
                        focus:border-rose-400 focus:ring-rose-400"
                      {...field}
                    />
                    <span
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 
                        cursor-pointer text-rose-400 hover:text-rose-600 transition"
                    >
                      <i className={`fa-regular ${showCurrentPassword ? "fa-eye" : "fa-eye-slash"}`} />
                    </span>
                  </div>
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
                    <i className="fa-solid fa-key absolute left-4 top-1/2 
                      -translate-y-1/2 text-rose-400" />
                    <Input
                      type={showNewPassword ? "text" : "password"}
                      placeholder="New password"
                      className="pl-11 pr-11 rounded-xl border-rose-200 
                        focus:border-rose-400 focus:ring-rose-400"
                      {...field}
                    />
                    <span
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 
                        cursor-pointer text-rose-400 hover:text-rose-600 transition"
                    >
                      <i className={`fa-regular ${showNewPassword ? "fa-eye" : "fa-eye-slash"}`} />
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
                    <i className="fa-solid fa-shield-halved absolute left-4 top-1/2 
                      -translate-y-1/2 text-rose-400" />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      className="pl-11 pr-11 rounded-xl border-rose-200 
                        focus:border-rose-400 focus:ring-rose-400"
                      {...field}
                    />
                    <span
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 
                        cursor-pointer text-rose-400 hover:text-rose-600 transition"
                    >
                      <i className={`fa-regular ${showConfirmPassword ? "fa-eye" : "fa-eye-slash"}`} />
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
            className="w-full h-12 text-base font-semibold rounded-xl
              bg-linear-to-r from-rose-500 to-pink-500
              hover:opacity-90 transition mt-2"
          >
            {loading ? "Updating..." : "Save New Password"}
          </Button>

        
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            className="w-full h-12 text-base font-semibold rounded-xl
              border-rose-200 text-rose-600 hover:bg-rose-50 transition"
          >
            Go Back
          </Button>
        </form>
      </Form>

      
      <div className="mt-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl">
        <div className="flex items-start gap-3">
          <i className="fa-solid fa-shield-heart text-rose-500 mt-0.5" />
          <div className="text-sm text-rose-700">
            <p className="font-semibold mb-1">Security Notice</p>
            <p>
              After updating your password, you’ll need to log in again using your new credentials.
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
);

}
