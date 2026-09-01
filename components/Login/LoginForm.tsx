"use client";

import { useLoginMutation } from "@/store/api/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FormInput from "./FormInput";
import FormError from "./FormError";
import SubmitButton from "./SubmitButton";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const [Login, { error, isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await Login({ email, password }).unwrap();
      router.push("/product");
    } catch {
      // error handled by error state
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white font-bold text-sm mx-auto">
            LF
          </div>
          <h1 className="mt-4 text-xl font-semibold text-foreground">
            LadyFirst Admin
          </h1>
          <p className="mt-1 text-sm text-muted">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormError error={error} />

          <FormInput
            id="email"
            label="Email"
            type="email"
            placeholder="admin@ladyfirst.com"
            value={email}
            onChange={setEmail}
          />

          <FormInput
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={setPassword}
          />

          <SubmitButton isLoading={isLoading} />
        </form>
      </div>
    </div>
  );
}
