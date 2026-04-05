"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function CreateJob({ user }: any) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!user) return alert("Not logged in");

    setLoading(true);

    await supabase.from("jobs").insert([
      {
        title,
        description,
        creator_id: user.id, // 🔥 LINK TO USER
      },
    ]);

    setLoading(false);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h2 className="text-lg font-semibold text-pink-600">
        💼 Post a Job
      </h2>

      <input
        className="w-full p-2 border rounded mt-3"
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full p-2 border rounded mt-2"
        placeholder="Job Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="mt-3 bg-purple-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Posting..." : "Post Job"}
      </button>
    </div>
  );
}