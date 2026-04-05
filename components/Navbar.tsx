"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
  // Get initial user
  const getUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    setUser(user);
  };

  getUser();

  // Listen to auth changes (LOGIN / LOGOUT)
  const { data: listener } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      setUser(session?.user || null);
    }
  );

  // Cleanup
  return () => {
    listener.subscription.unsubscribe();
  };
}, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <div className="w-full flex justify-between items-center px-6 py-4 bg-white shadow">
      
      {/* LEFT */}
      <h1
        className="text-xl font-bold text-pink-600 cursor-pointer"
        onClick={() => router.push("/")}
      >
        Warrior Woman 🌸
      </h1>

      {/* CENTER LINKS */}
      <div className="hidden md:flex gap-6 text-gray-600">
        <span onClick={() => router.push("/")} className="cursor-pointer hover:text-pink-500">
          Home
        </span>
        <span onClick={() => router.replace("/blogs")} className="cursor-pointer hover:text-pink-500">
          Stories
        </span>
        <span onClick={() => router.push("/dashboard")} className="cursor-pointer hover:text-pink-500">
          Dashboard
        </span>
        <span onClick={() => router.push("/jobs")} className="cursor-pointer hover:text-pink-500">
          Jobs
        </span>
        <span onClick={() => router.push("/mentors")} className="cursor-pointer hover:text-pink-500">
          Mentors
        </span>
      </div>

      {/* RIGHT (AUTH) */}
      <div>
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="bg-pink-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="bg-pink-500 text-white px-4 py-2 rounded"
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
}