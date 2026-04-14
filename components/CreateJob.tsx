"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function CreateJob({ user }: any) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");       // 📩 NEW
  const [applyLink, setApplyLink] = useState("");   // 🔗 NEW
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!user) return alert("Not logged in");

    setLoading(true);

    await supabase.from("jobs").insert([
      {
        title,
        description,
        contact,        // ✅ send to DB
        apply_link: applyLink, // ✅ send to DB
        creator_id: user.id,
      },
    ]);

    setLoading(false);

    // reset form
    setTitle("");
    setDescription("");
    setContact("");
    setApplyLink("");
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h2 className="text-lg font-semibold text-pink-600">
        💼 Post a Job
      </h2>

      {/* TITLE */}
      <input
        className="w-full p-2 border rounded mt-3"
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* DESCRIPTION */}
      <textarea
        className="w-full p-2 border rounded mt-2"
        placeholder="Job Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* CONTACT */}
      <input
        className="w-full p-2 border rounded mt-2"
        placeholder="Contact (email / phone / WhatsApp)"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
      />

      {/* APPLY LINK */}
      <input
        className="w-full p-2 border rounded mt-2"
        placeholder="Apply Link (Google Form / Website)"
        value={applyLink}
        onChange={(e) => setApplyLink(e.target.value)}
      />

      {/* BUTTON */}
      <button
        onClick={handleSubmit}
        className="mt-3 bg-purple-500 text-white px-4 py-2 rounded w-full"
      >
        {loading ? "Posting..." : "Post Job"}
      </button>
    </div>
  );
}