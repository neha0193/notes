import prisma from "@/lib/prisma";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import DeleteNote from "./delete-note";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { formatDate } from "@/components/formatDate";

export default async function UserPage() {
  const { userId } = await auth();
  if (!userId) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Main content */}
        <main className="grow flex items-center justify-center">
          <div className="text-center p-6">
            <h1 className="text-2xl font-semibold">Access Denied</h1>
            <p className="text-gray-500 mt-2">
              Only logged in users can visit this page.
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

  const notes = await prisma.note.findMany({
    where: {
      user: {
        clerkUserId: userId,
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="grow">
        <div className="max-w-5xl mx-auto px-6 py-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">My Notes</h1>

            <Link href="/create-note">
              <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                + Create Note
              </button>
            </Link>
          </div>

          {/* Notes Grid */}
          <div className="space-y-4">
            {notes.length === 0 ? (
              <div className="text-center py-16 border rounded-xl bg-white shadow-sm">
                <p className="text-gray-500 font-semibold mt-2">
                  No notes yet. 
                </p>
                <p className="text-gray-500 font-semibold mt-2">
                  Create your first note to get started.
                </p>
              </div>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  className="grid grid-cols-[120px_1fr] items-center bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
                >
                  {/* Date */}
                  <div className="text-sm text-gray-500">
                    {formatDate(new Date(note.createdAt))}
                  </div>

                  {/* Right Content */}
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/${note.id}`}
                      className="font-semibold text-gray-900 hover:underline"
                    >
                      {note.title}
                    </Link>

                    <div className="flex items-center gap-4 ml-4">
                      <Link
                        href={`/edit/${note.id}`}
                        className="text-blue-500 hover:underline text-sm font-semibold"
                      >
                        Edit
                      </Link>

                      <DeleteNote data={note.id} />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
