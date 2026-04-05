"use client";

import StoriesSection from "@/components/StoryCards";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-pink-50 px-6 py-10">
      {/* HERO */}
      <section className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-pink-600">
          Warrior Woman 🌸
        </h1>
        <p className="mt-4 text-gray-600 text-lg">
          A safe space for women to learn, grow, and build their careers.
        </p>
      </section>

      {/* STORIES (Instagram style) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-pink-600 mb-4">
          ✨ Top Stories
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {/*[1, 2, 3, 4, 5].map((item) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={item}
              className="min-w-[120px] h-[200px] rounded-2xl bg-gradient-to-t from-pink-400 to-purple-300 flex items-end p-3 text-white shadow-lg cursor-pointer"
            >
              <p className="text-sm font-medium">Story {item}</p>
            </motion.div>
          ))*/}
          <StoriesSection />
        </div>
      </section>

      {/* FEATURE SECTIONS */}
      <section className="grid md:grid-cols-2 gap-8 mt-12">
        {/* Learn */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={()=>{
          router.push("/mentors")
        }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <img
            alt="%"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            className="rounded-xl h-40 w-full object-cover mb-4"
          />
          <h3 className="text-xl font-semibold text-pink-600">
            📚 Learn Skills
          </h3>
          <p className="text-gray-600 mt-2">
            Access curated resources in tech, business, and creativity to grow
            your skills.
          </p>
        </motion.div>

        {/* Blogs */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={()=>{
          router.push("/blogs")
        }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <img
            alt="%"
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643"
            className="rounded-xl h-40 w-full object-cover mb-4"
          />
          <h3 className="text-xl font-semibold text-pink-600">
            ✍️ Stories & Blogs
          </h3>
          <p className="text-gray-600 mt-2">
            Read inspiring journeys of women who broke barriers and built
            success.
          </p>
        </motion.div>

        {/* Jobs */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={()=>{
          router.push("/jobs")
        }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <img
            alt="%"
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
            className="rounded-xl h-40 w-full object-cover mb-4"
          />
          <h3 className="text-xl font-semibold text-pink-600">
            💼 Job Opportunities
          </h3>
          <p className="text-gray-600 mt-2">
            Discover jobs, internships, and freelance opportunities tailored
            for you.
          </p>
        </motion.div>

        {/* Mentors */}
        <motion.div
        onClick={()=>{
          router.push("/mentors")
        }}
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <img
            alt="%"
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            className="rounded-xl h-40 w-full object-cover mb-4"
          />
          <h3 className="text-xl font-semibold text-pink-600">
            🧑‍🏫 Mentorship
          </h3>
          <p className="text-gray-600 mt-2">
            Learn from experienced mentors who guide you in your journey.
          </p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="mt-16 text-center">
        <h2 className="text-2xl font-semibold text-pink-600">
          Start Your Journey Today 💫
        </h2>
        <button className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg" onClick={()=>{
          router.push("/signup")
        }}>
          Join Now
        </button>
      </section>
    </main>
  );
}
