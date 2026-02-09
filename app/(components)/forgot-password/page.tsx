"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
import {
    forgotPassword,
    verifyResetCode,
    resetPassword,
} from "@/app/Api/forgotPassword.api";

const emailSchema = z.object({
    email: z.string().email("Enter a valid email address"),
});

const codeSchema = z.object({
    resetCode: z.string().min(4, "Please enter a reset code with 4 or more characters"),
});

const passwordSchema = z
    .object({
        newPassword: z.string().min(6, "Please enter a password with 6 or more characters."),
        confirmPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

type Step = "email" | "code" | "password" | "success";

export default function ForgotPassword() {
    const router = useRouter();
    const [step, setStep] = useState<Step>("email");
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const emailForm = useForm({
        defaultValues: { email: "" },
        resolver: zodResolver(emailSchema),
    });

    const codeForm = useForm({
        defaultValues: { resetCode: "" },
        resolver: zodResolver(codeSchema),
    });

    const passwordForm = useForm({
        defaultValues: { newPassword: "", confirmPassword: "" },
        resolver: zodResolver(passwordSchema),
    });

    const handleSendEmail = async (values: { email: string }) => {
        setLoading(true);
        try {
            await forgotPassword(values.email);
            setEmail(values.email);
            toast.success("Check your email for the reset code");
            setStep("code");
        } catch (err) {
            console.error("Forgot password error:", err);
            const errorMessage = err instanceof Error ? err.message : "unable to send reset email";

        
            if (errorMessage.includes("500:") || errorMessage.includes("500") || errorMessage.includes("Internal Server Error")) {
                toast.error("This email doesn’t exist in our system. Please check or register first.");
            } else if (errorMessage.includes("404:") || errorMessage.includes("404") || errorMessage.includes("not found")) {
                toast.error("We couldn’t find this email. Please register first.");
            } else if (errorMessage.includes("there was a problem sending the email. Please retry.")) {
                toast.error("We couldn’t locate your email. Try again or create an account.");
            } else {
                const cleanMessage = errorMessage.includes(":")
                    ? errorMessage.split(":").slice(1).join(":").trim()
                    : errorMessage;
                toast.error(cleanMessage || "Oops! We couldn’t send your reset email. Please retry.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyCode = async (values: { resetCode: string }) => {
        setLoading(true);
        try {
            await verifyResetCode(values.resetCode);
            toast.success("Code verified successfully");
            setStep("password");
        } catch (err) {
            console.error("The code you entered is incorrect:", err);
            const errorMessage = err instanceof Error ? err.message : "Invalid reset code";


            const cleanMessage = errorMessage.includes(":")
                ? errorMessage.split(":").slice(1).join(":").trim()
                : errorMessage;

            if (cleanMessage.includes("expired")) {
                toast.error("The code has expired. Request a new reset code to proceed.");
            } else if (cleanMessage.includes("invalid") || cleanMessage.includes("incorrect")) {
                toast.error("Invalid code. Please check and try again.");
            } else {
                toast.error(cleanMessage || "Invalid reset code. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleResendCode = async () => {
        setLoading(true);
        try {
            await forgotPassword(email);
            toast.success("We’ve sent a new reset code to your email address");
        } catch (err) {
            console.error("Resend code error:", err);
            toast.error("Oops! We couldn’t resend your code. Please retry");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (values: {
        newPassword: string;
        confirmPassword: string;
    }) => {
        setLoading(true);
        try {
            await resetPassword(email, values.newPassword);
            toast.success("Password reset successfully");
            setStep("success");
        } catch (err) {
            console.error("Reset password Failed:", err);
            const errorMessage = err instanceof Error ? err.message : "Failed to reset password";

          
            const cleanMessage = errorMessage.includes(":")
                ? errorMessage.split(":").slice(1).join(":").trim()
                : errorMessage;

            toast.error(cleanMessage || "Password reset unsuccessful. Please attempt again");
        } finally {
            setLoading(false);
        }
    };

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center gap-2 mb-6">
            {["email", "code", "password"].map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                    <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${step === s || (step === "success" && i === 2)
                            ? "bg-black text-white scale-110"
                            : ["email", "code", "password"].indexOf(step) > i ||
                                step === "success"
                                ? "bg-amber-600 text-white"
                                : "bg-gray-100 text-gray-700"
                            }`}
                    >
                        {["email", "code", "password"].indexOf(step) > i ||
                            step === "success" ? (
                            <i className="fa-solid fa-check text-sm" />
                        ) : (
                            i + 1
                        )}
                    </div>
                    {i < 2 && (
                        <div
                            className={`w-8 h-1 rounded ${["email", "code", "password"].indexOf(step) > i ||
                                step === "success"
                                ? "bg-amber-600"
                                : "bg-gray-300"
                                }`}
                        />
                    )}
                </div>
            ))}
        </div>
    );

   return (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-linear-to-br from-rose-50 via-white to-purple-50 px-4 py-8">
    <div className="bg-white/80 backdrop-blur border border-rose-100 p-8 sm:p-10 rounded-3xl shadow-2xl w-full max-w-md">

      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-linear-to-br from-rose-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-white text-2xl font-bold">S</span>
        </div>
      </div>

      {step !== "success" && renderStepIndicator()}

      {step === "email" && (
        <>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center bg-linear-to-r from-rose-500 to-purple-500 bg-clip-text text-transparent">
            Reset your password
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Enter your email and we’ll send you a verification code
          </p>

          <Form {...emailForm}>
            <form
              onSubmit={emailForm.handleSubmit(handleSendEmail)}
              className="flex flex-col gap-4"
            >
              <FormField
                control={emailForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <i className="fa-regular fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <Input
                          type="email"
                          placeholder="Email address"
                          className="pl-10 rounded-xl"
                          {...field}
                        />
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
                  bg-linear-to-r from-rose-500 to-purple-500 text-white
                  hover:opacity-90 transition"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  "Send Code"
                )}
              </Button>
            </form>
          </Form>
        </>
      )}

      {step === "code" && (
        <>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-gray-900">
            Verify code
          </h2>
          <p className="text-center text-gray-600 mb-6">
            We sent a code to <span className="font-semibold">{email}</span>
          </p>

          <Form {...codeForm}>
            <form
              onSubmit={codeForm.handleSubmit(handleVerifyCode)}
              className="flex flex-col gap-4"
            >
              <FormField
                control={codeForm.control}
                name="resetCode"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <i className="fa-solid fa-shield-keyhole absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <Input
                          placeholder="••••"
                          className="pl-10 text-center tracking-widest font-mono rounded-xl"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl font-semibold
                  bg-linear-to-r from-purple-500 to-pink-500 text-white
                  hover:opacity-90 transition"
              >
                {loading ? "Verifying..." : "Confirm"}
              </Button>

              <div className="flex justify-between text-sm">
                <button
                  type="button"
                  onClick={() => setStep("email")}
                  className="text-gray-500 hover:text-gray-800 transition"
                >
                  Change email
                </button>
                <button
                  type="button"
                  onClick={handleResendCode}
                  className="text-rose-600 font-semibold hover:underline"
                >
                  Resend code
                </button>
              </div>
            </form>
          </Form>
        </>
      )}

      {step === "password" && (
        <>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-gray-900">
            Create new password
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Choose a strong password you’ll remember
          </p>

          <Form {...passwordForm}>
            <form
              onSubmit={passwordForm.handleSubmit(handleResetPassword)}
              className="flex flex-col gap-4"
            >
              <FormField
                control={passwordForm.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="New password"
                        className="rounded-xl"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={passwordForm.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm password"
                        className="rounded-xl"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl font-semibold
                  bg-linear-to-r from-rose-500 to-purple-500 text-white
                  hover:opacity-90 transition"
              >
                {loading ? "Updating..." : "Update password"}
              </Button>
            </form>
          </Form>
        </>
      )}

      {step === "success" && (
        <div className="text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
            <i className="fa-solid fa-check text-3xl text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">
            All set 🎉
          </h2>
          <p className="text-gray-600 mb-6">
            Your password has been updated successfully
          </p>
          <Button
            onClick={() => router.push("/login")}
            className="w-full h-12 rounded-xl font-semibold
              bg-linear-to-r from-purple-500 to-pink-500 text-white"
          >
            Sign in
          </Button>
        </div>
      )}
    </div>
  </div>
);

}
