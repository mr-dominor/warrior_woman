"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Convo({ blogId, userId }: any) {
  const [comments, setComments] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchComments = async () => {
      const { data, error } = await supabase
        .from("convo")
        .select(`
          id,
          comment,
          created_at,
          profiles (
            name,
            avatar_url
          )
        `)
        .eq("blog_id", blogId)
        .order("created_at", { ascending: false });

      if (!error) setComments(data || []);
      setLoading(false);
    };

    if (blogId) fetchComments();
  }, [blogId]);

  const handlePost = async () => {
    if (!input.trim() || !userId) return;

    setPosting(true);
    setErrorMsg("");

    const { data, error } = await supabase
      .from("convo")
      .insert([
        {
          blog_id: blogId,
          user_id: userId,
          comment: input,
        },
      ])
      .select(`
        id,
        comment,
        created_at,
        profiles (
          name,
          avatar_url
        )
      `)
      .single();

    setPosting(false);

    if (!error && data) {
      setComments((prev) => [data, ...prev]);
      setInput("");
    } else {
      console.error(error);
      setErrorMsg("Failed to post comment");
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl p-4 mt-6">

      <h3 className="text-sm font-semibold text-pink-600 mb-2">
        💬 Comments
      </h3>

      {/* ERROR */}
      {errorMsg && (
        <div className="bg-red-100 text-red-600 text-sm p-2 rounded mb-2">
          {errorMsg}
        </div>
      )}

      {/* COMMENTS LIST */}
      <div className="max-h-60 overflow-y-auto space-y-3">
        {loading ? (
          <p className="text-gray-400 text-sm">Loading...</p>
        ) : comments.length === 0 ? (
          <p className="text-gray-400 text-sm">No comments yet</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="flex gap-2">
              <img
                src={
                  c.profiles?.avatar_url ||
                  "https://via.placeholder.com/30"
                }
                className="w-7 h-7 rounded-full"
              />
              <div className="bg-white p-2 rounded shadow-sm w-full">
                <p className="text-xs font-semibold">
                  {c.profiles?.name || "Anonymous"}
                </p>
                <p className="text-sm text-gray-600">
                  {c.comment}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* INPUT */}
      <div className="flex gap-2 mt-3">
        <input
          className="flex-1 p-2 border rounded text-sm"
          placeholder="Write a comment..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={handlePost}
          disabled={posting}
          className="bg-pink-500 text-white px-3 rounded text-sm disabled:opacity-50"
        >
          {posting ? "..." : "Post"}
        </button>
      </div>
    </div>
  );
}