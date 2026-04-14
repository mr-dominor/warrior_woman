"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import CreateProfile from "@/components/Form";
import CreateJob from "@/components/CreateJob";
import CreateBlog from "@/components/CreateStory";
import { useRouter } from "next/navigation";
import SkillsCard from "@/components/skillsCard";
import ExperienceCard from "@/components/expCard";
import CertificationsCard from "@/components/certificateCard";
import AchievementsCard from "@/components/achievementCard";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter()
  useEffect(() => {
    const getData = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);

      if (user) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        setProfile(data);
      }

      setLoading(false);
    };

    getData();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500">
        Loading your space...
      </div>
    );

  if (!profile) {
    return <CreateProfile user={user} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-6">
      
      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow p-6 flex items-center gap-6">
        
        {/* PROFILE IMAGE */}
        <img
          src={
            profile.avatar_url ||
            "https://via.placeholder.com/100"
          }
          className="w-24 h-24 rounded-full object-cover border-4 border-pink-200"
        />

        {/* INFO */}
        <div>
          <h1 className="text-2xl font-bold text-pink-600">
            {profile.name} 🌸
          </h1>
          <p className="text-gray-500">{profile.bio}</p>

          <span className="inline-block mt-2 px-3 py-1 text-sm bg-pink-100 text-pink-600 rounded-full">
            {profile.role}
          </span>
        </div>
      </div>

      {/* GRID SECTION */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">

        {/* SKILLS */}
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-lg font-semibold text-pink-600">
            💡 Skills
          </h2>
          <p className="mt-2 text-gray-600">
            {profile.skills || "No skills added yet"}
          </p>
        </div>
        

        {/* EDUCATION */}
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-lg font-semibold text-pink-600">
            🎓 Education
          </h2>
          <p className="mt-2 text-gray-600">
            {profile.education || "No education info"}
          </p>
        </div>
        <ExperienceCard userId={user?.id}
  initialValue={profile.experience} />
  <CertificationsCard userId={user?.id}
  initialValue={profile.certifications} />
  <AchievementsCard userId={user?.id}
  initialValue={profile.achievements} />

        {/* QUICK ACTIONS */}
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-lg font-semibold text-pink-600">
            ⚡ Quick Actions
          </h2>

          <div className="mt-3 flex flex-col gap-2">
            <button className="bg-pink-500 text-white py-2 rounded" onClick={()=>{
          router.push("/blogs")
        }}>
              Explore Blogs
            </button>

            <button className="bg-purple-500 text-white py-2 rounded" onClick={()=>{
          router.push("/mentors")
        }}>
              Explore Mentors
            </button>
          </div>
        </div>

        {/* ACTIVITY (placeholder for future) */}
        
      </div>
      {/* CREATE CONTENT SECTION */}
<div className="mt-10 grid md:grid-cols-2 gap-6">

  {/* CREATE STORY */}
  <CreateBlog user={user} />

  {/* CREATE JOB */}
  <CreateJob user={user} />

</div>
    </div>
  );
}