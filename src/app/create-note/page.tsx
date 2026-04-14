"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { toast } from "react-toastify";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function CreateNotePage() {
  const { user } = useUser();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isSubmitting) return; // extra safety

    setIsSubmitting(true);

    try {
      const res = await fetch("/api", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to create note");
      }

      toast.success("Note created successfully!");
      setTitle("");
      setContent("");

      setTimeout(() => {
        redirect(`/user`);
      }, 2000);
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setIsSubmitting(false); // re-enable if needed
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Main content */}
        <main className="grow flex items-center justify-center">
          <div className="text-center p-6">
            <h1 className="text-2xl font-semibold">Access Denied</h1>
            <p className="text-gray-500 mt-2">
              Only logged in users can create posts.
            </p>
            <p className="mt-2">You should log in or sign up first</p>
          </div>
        </main>

        {/* Footer at bottom */}
        <div className="">
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="grow">
        <div className="max-w-2xl mx-auto px-6 mt-12">
          <h1 className="text-3xl font-semibold mb-6">Create Note</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border rounded p-3"
            />

            <textarea
              placeholder="Write your Note content..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="border rounded p-3 h-64"
            />

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-5 py-2 rounded transition ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {isSubmitting ? "Saving..." : "Save"}
              </button>
              <button
                type="reset"
                className="bg-black text-white px-5 py-2 rounded hover:bg-gray-800 transition"
                onClick={() => redirect(`/user`)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
