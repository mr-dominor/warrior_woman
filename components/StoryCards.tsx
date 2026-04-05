"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function StoriesSection() {
  const [stories, setStories] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchStories = async () => {
      const { data, error } = await supabase
        .from("blogs")
        .select("id, image_url")
        .not("image_url", "is", null)
        .order("created_at", { ascending: false })
        .limit(4); // 🔥 ONLY TOP 4

      if (!error) setStories(data);
    };

    fetchStories();
  }, []);

  return (
    <section className="mt-12">

      {/* EMPTY STATE */}
      {stories.length === 0 && (
        <p className="text-gray-500">No stories yet</p>
      )}

      {/* STORIES ROW */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stories.map((story) => (
          <motion.div
            key={story.id}
            whileHover={{ scale: 1.08 }}
            onClick={() => router.push("/blogs")}
            className="min-w-[120px] h-[200px] rounded-2xl overflow-hidden shadow-md cursor-pointer relative"
          >
            {/* IMAGE */}
            <img
              src={story.image_url}
              className="w-full h-full object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/60 to-transparent p-2">
              <p className="text-white text-xs">View Story</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}