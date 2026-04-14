"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function SkillsCard({ user, initialValue }: any) {
  const [skills, setSkills] = useState(initialValue || "");
  const [input, setInput] = useState(initialValue || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({ skills: input })
      .eq("id", user.id);

    setSaving(false);

    if (!error) {
      setSkills(input); // update display AFTER save
    } else {
      alert("Error saving skills");
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h2 className="text-pink-600 font-semibold">💡 Skills</h2>

      <p className="mt-2 text-gray-600 whitespace-pre-line">
        {skills || "No skills added"}
      </p>

      <textarea
        className="w-full mt-3 p-2 border rounded"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add your skills"
      />

      <button
        onClick={handleSave}
        className="mt-2 bg-pink-500 text-white px-3 py-1 rounded"
      >
        {saving ? "Saving..." : "Save"}
      </button>
    </div>
  );
}