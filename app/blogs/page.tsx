"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Convo from "@/components/Convo";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      // 🔥 GET USER
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);

      // 🔥 GET BLOGS
      const { data, error } = await supabase
        .from("blogs")
        .select(`
          *,
          profiles (
            name,
            avatar_url
          )
        `)
        .order("created_at", { ascending: false });

      if (!error) setBlogs(data || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Loading stories...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-10 px-4">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center text-pink-600">
        🌸 Stories & Blogs
      </h1>

      <p className="text-center text-gray-500 mt-2">
        Real journeys, real inspiration
      </p>

      {/* BLOG LIST */}
      <div className="max-w-4xl mx-auto mt-10 space-y-10">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-3xl shadow-lg overflow-hidden"
          >

            {/* IMAGE */}
            {blog.image_url && (
              <img
                src={blog.image_url}
                className="w-full h-72 object-cover"
              />
            )}

            {/* CONTENT */}
            <div className="p-6">

              {/* CREATOR */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={
                    blog.profiles?.avatar_url ||
                    "https://via.placeholder.com/40"
                  }
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-sm text-gray-600">
                  {blog.profiles?.name || "Anonymous"}
                </span>
              </div>

              {/* TITLE */}
              <h2 className="text-xl font-semibold text-pink-600">
                {blog.title}
              </h2>

              {/* CONTENT */}
              <p className="text-gray-700 mt-3 leading-relaxed">
                {blog.content}
              </p>

              {/* FOOTER */}
              <p className="text-xs text-gray-400 mt-4">
                Posted recently
              </p>

              {/* 💬 COMMENTS COMPONENT */}
              <Convo
                blogId={blog.id}
                userId={user?.id}
              />

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}