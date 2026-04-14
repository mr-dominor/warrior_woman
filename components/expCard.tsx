"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function ExperienceCard({ userId, initialValue }: any) {
  const [experience, setExperience] = useState(initialValue || "");
  const [input, setInput] = useState("");
  const [saving, setSaving] = useState(false);

  const [status, setStatus] = useState<null | "success" | "error">(null);
  const [message, setMessage] = useState("");

  const handleSave = async () => {
    if (!userId) {
      setStatus("error");
      setMessage("User not loaded");
      return;
    }

    if (!input.trim()) return;

    setSaving(true);
    setStatus(null);

    const updated = experience ? `${experience}\n${input}` : input;

    const { error } = await supabase
      .from("profiles")
      .update({ experience: updated })
      .eq("id", userId);

    setSaving(false);

    if (!error) {
      setExperience(updated);
      setInput("");

      setStatus("success");
      setMessage("Experience added ✅");

      setTimeout(() => setStatus(null), 3000);
    } else {
      setStatus("error");
      setMessage("Failed to add experience ❌");
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h2 className="text-pink-600 font-semibold">💼 Experience</h2>

      {status && (
        <div className={`mt-2 p-2 rounded text-sm ${status === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {message}
        </div>
      )}

      <div className="mt-2 max-h-40 overflow-y-auto bg-gray-50 p-3 rounded border">
        {experience ? (
          <ul className="list-disc pl-5 text-gray-600 space-y-1">
            {experience.split("\n").map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">No experience added</p>
        )}
      </div>

      <textarea
        className="w-full mt-3 p-2 border rounded"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add new experience"
      />

      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-2 bg-pink-500 text-white px-3 py-1 rounded disabled:opacity-50"
      >
        {saving ? "Saving..." : "Add"}
      </button>
    </div>
  );
}