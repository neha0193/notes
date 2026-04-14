"use client";
import { redirect } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function EditNote({ data, id }: { data: any; id: string }) {
  const [title, setTitle] = useState(data.title);
  const [content, setContent] = useState(data.content);
  const [showGuide, setShowGuide] = useState(false);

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
        redirect(`/${id}`);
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
          <h1 className="text-3xl font-semibold mb-6">Edit Note</h1>

          <button
            type="button"
            onClick={() => setShowGuide(true)}
            className="text-sm text-blue-600 underline mb-2 self-start"
          >
            How to write notes (Markdown guide)
          </button>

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
                onClick={() => redirect(`/user`)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
        {showGuide && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white max-w-lg w-full p-6 rounded-lg shadow-lg relative">
              {/* Close button */}
              <button
                onClick={() => setShowGuide(false)}
                className="absolute top-2 right-3 text-gray-500 hover:text-black"
              >
                ✕
              </button>

              <h2 className="text-xl font-semibold mb-4">
                How to Write Good Notes Using Markdown
              </h2>

              <div className="text-sm text-gray-700 space-y-3">
                <p>
                  Markdown helps you format your notes clearly and beautifully.
                  Here are some simple tips:
                </p>

                <p>
                  <strong>1. Use Headings</strong>
                  <br />
                  Use # for main headings and ## for subheadings.
                </p>

                <pre className="bg-gray-100 p-2 rounded text-xs">
                  {`# My Note Title
## Section`}
                </pre>

                <p>
                  <strong>2. Write Short Paragraphs</strong>
                  <br />
                  Keep your sentences short and readable.
                </p>

                <p>
                  <strong>3. Use Lists</strong>
                </p>
                <pre className="bg-gray-100 p-2 rounded text-xs">
                  {`- Point one
- Point two`}
                </pre>

                <p>
                  <strong>4. Highlight Important Text</strong>
                  <br />
                  Use **bold** and *italic*
                </p>

                <p>
                  <strong>5. Add Links</strong>
                  <br />
                  Use [text](url)
                </p>

                <p>
                  <strong>6. while adding code snippet</strong>
                  <br />
                  use ``` hello world ```
                </p>

                <p>
                  <strong>7. Keep it Clean</strong>
                  <br />
                  Organize with spacing and headings.
                </p>

                <p className="text-xs text-gray-500">
                  Tip: Think of your note like a small article—clear structure
                  makes it easier to read.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
