"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CreateProfile({ user }: any) {
  const router = useRouter();
  if(!user || user === null){
    router.push("/login")
  }
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [role, setRole] = useState("learner");
  const [bio, setBio] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("");
  const [loading, setLoading] = useState(false);

  // 👇 Your avatars from public folder
  const avatars = [
    "/avataaars.png",
    "/avataaars (1).png",
    "/avataaars (2).png",
    "/avataaars (3).png",
    "/avataaars (4).png",
  ];
  useEffect(() => {
    console.log(selectedAvatar)
  }, [selectedAvatar])
  
  const handleSubmit = async () => {
    setLoading(true);

    await supabase.from("profiles").insert([
      {
        id: user.id,
        name,
        skills,
        education,
        role,
        bio,
        avatar_url:
          selectedAvatar ||
          avatars[Math.floor(Math.random() * avatars.length)], // fallback
      },
    ]);

    setLoading(false);
    location.reload();
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-pink-600">
        Create Your Profile 🌸
      </h2>

      {/* INPUTS */}
      <input
        className="w-full p-3 border rounded mt-4"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full p-3 border rounded mt-2"
        placeholder="Skills"
        onChange={(e) => setSkills(e.target.value)}
      />

      <input
        className="w-full p-3 border rounded mt-2"
        placeholder="Education"
        onChange={(e) => setEducation(e.target.value)}
      />

      <textarea
        className="w-full p-3 border rounded mt-2"
        placeholder="Bio"
        onChange={(e) => setBio(e.target.value)}
      />

      {/* ROLE */}
      <select
        className="w-full p-3 border rounded mt-2"
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="learner">Learner</option>
        <option value="mentor">Mentor</option>
        <option value="entrepreneur">Entrepreneur</option>
      </select>

      {/* 💖 AVATAR SELECTOR */}
      <div className="mt-4">
        <p className="text-sm text-gray-600 mb-2">
          Choose your avatar 💖
        </p>

        <div className="relative flex gap-3 flex-wrap">
          {avatars.map((avatar) => (
            <img
              alt="?"
              key={avatar}
              src={avatar}
              
              onClick={() => setSelectedAvatar(avatar)}
              className={`w-16 h-16 rounded-full cursor-pointer border-4 transition ${
                selectedAvatar === avatar
                  ? "border-pink-500 scale-105"
                  : "border-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      {/* BUTTON */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full mt-6 bg-pink-500 text-white py-3 rounded"
      >
        {loading ? "Saving..." : "Save Profile"}
      </button>
    </div>
  );
}