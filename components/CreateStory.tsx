"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function CreateBlog({ user }: any) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<any>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    if (!user) {
      setError("User not logged in");
      return;
    }

    if (!title || !content) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = "";

      // Upload image
      if (file) {
        const fileName = `${user.id}-${Date.now()}-${file.name}`;

        const { error: uploadError } = await supabase.storage
          .from("images")
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from("images")
          .getPublicUrl(fileName);

        imageUrl = data.publicUrl;
      }

      // Save blog
      const { error: insertError } = await supabase.from("blogs").insert([
        {
          title,
          content,
          image_url: imageUrl,
          creator_id: user.id,
        },
      ]);

      if (insertError) throw insertError;

      // Reset
      setTitle("");
      setContent("");
      setFile(null);
      setPreview("");
    } catch (err: any) {
        console.log(err)
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-lg font-semibold text-pink-600">
        ✍️ Create Blog
      </h2>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <input
        className="w-full p-3 border rounded mt-4"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="file"
        accept="image/*"
        className="mt-3"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            setFile(file);
            setPreview(URL.createObjectURL(file));
          }
        }}
      />

      {preview && (
        <img
          alt="?"
          src={preview}
          className="mt-3 w-full h-40 object-cover rounded"
        />
      )}

      <textarea
        className="w-full p-3 border rounded mt-4"
        placeholder="Write your blog..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full mt-5 bg-pink-500 text-white py-3 rounded"
      >
        {loading ? "Publishing..." : "Publish Blog"}
      </button>
    </div>
  );
}