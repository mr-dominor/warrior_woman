"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-pink-200 to-purple-200 items-center justify-center">
        <div className="text-center px-10">
          <h1 className="text-4xl font-bold text-pink-700">
            Welcome Back 💖
          </h1>
          <p className="mt-4 text-gray-700">
            Continue your journey of growth, learning and empowerment.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md p-8 rounded-2xl shadow-lg"
        >
          <h2 className="text-3xl font-bold text-pink-600 text-center">
            Login 🌸
          </h2>

          <div className="mt-6">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border rounded-lg mb-4 focus:outline-pink-400"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded-lg mb-2 focus:outline-pink-400"
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* ERROR MESSAGE */}
            {errorMsg && (
              <p className="text-red-500 text-sm mb-3">
                {errorMsg}
              </p>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition ${
                loading
                  ? "bg-pink-300 cursor-not-allowed"
                  : "bg-pink-500 hover:bg-pink-600"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>

          <p className="text-center text-sm mt-4 text-gray-500">
            Don’t have an account?{" "}
            <span
              onClick={() => router.push("/signup")}
              className="text-pink-500 cursor-pointer"
            >
              Sign up
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}