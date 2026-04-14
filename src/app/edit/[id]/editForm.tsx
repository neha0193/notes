"use client";
import { redirect } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import Header from "@/components/header";
import Footer from "@/components/footer";


export default function EditNote({ data, id }: { data: any; id: string }) {
  const [title, setTitle] = useState(data.title);
  const [content, setContent] = useState(data.content);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "PATCH", // ✅ update
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      if (!res.ok) throw new Error();

      toast.success("Note updated successfully!");
      setTitle("");
      setContent("");
      setTimeout(() => {
        redirect(`/${id}`)
      }, 2000);
    } catch {
      toast.error("Something went wrong!");
    }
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
                  className="bg-black text-white px-5 py-2 rounded hover:bg-gray-800 transition"
                >
                  Save
                </button>
                <button
                  type="reset"
                  className="bg-black text-white px-5 py-2 rounded hover:bg-gray-800 transition"
                  onClick={()=>redirect(`/user`)}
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
  