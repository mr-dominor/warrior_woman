"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select(`
          *,
          profiles (
            name,
            avatar_url
          )
        `)
        .order("created_at", { ascending: false });

      if (!error) setJobs(data);
      setLoading(false);
    };

    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Loading opportunities...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-6">
      
      {/* HEADER */}
      <h1 className="text-3xl font-bold text-pink-600 text-center">
        💼 Opportunities for You
      </h1>

      <p className="text-center text-gray-500 mt-2">
        Discover jobs shared by women entrepreneurs & mentors
      </p>

      {/* JOBS GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition p-5"
          >
            {/* CREATOR */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src={
                  job.profiles?.avatar_url ||
                  "https://via.placeholder.com/40"
                }
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="text-sm text-gray-600">
                {job.profiles?.name || "Anonymous"}
              </span>
            </div>

            {/* TITLE */}
            <h2 className="text-lg font-semibold text-pink-600">
              {job.title}
            </h2>

            {/* DESCRIPTION */}
            <p className="text-gray-600 text-sm mt-2 line-clamp-3">
              {job.description}
            </p>

            {/* CONTACT */}
            <div className="mt-4 p-3 bg-pink-50 rounded-lg">
              <p className="text-sm text-gray-700">
                📩 Contact:
              </p>
              <p className="text-sm font-medium text-pink-600 break-all">
                {job.contact || "Not provided"}
              </p>
            </div>

            {/* FOOTER */}
            <p className="text-xs text-gray-400 mt-3">
              Posted recently
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}