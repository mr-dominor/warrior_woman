"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function MentorsPage() {
  const [mentors, setMentors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMentors = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "mentor");

      if (!error) setMentors(data);
      setLoading(false);
    };

    fetchMentors();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Loading mentors...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-6">
      
      {/* HEADER */}
      <h1 className="text-3xl font-bold text-pink-600 text-center">
        🌸 Meet Our Mentors
      </h1>

      <p className="text-center text-gray-500 mt-2">
        Learn from experienced women guiding others forward
      </p>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mt-12">
        {mentors.map((mentor) => (
          <div
            key={mentor.id}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition"
          >
            
            {/* BIG CIRCULAR IMAGE */}
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-pink-200 shadow-md">
              <img
                src={
                  mentor.avatar_url ||
                  "https://via.placeholder.com/200"
                }
                className="w-full h-full object-cover"
              />
            </div>

            {/* NAME */}
            <h2 className="mt-5 text-xl font-semibold text-pink-600">
              {mentor.name}
            </h2>

            {/* ROLE */}
            <span className="mt-1 px-3 py-1 text-xs bg-pink-100 text-pink-600 rounded-full">
              Mentor
            </span>

            {/* BIO */}
            <p className="text-gray-600 text-sm mt-3 line-clamp-3">
              {mentor.bio || "No bio provided"}
            </p>

            {/* SKILLS */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {mentor.skills?.split(",").map((skill: string, i: number) => (
                <span
                  key={i}
                  className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full"
                >
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}