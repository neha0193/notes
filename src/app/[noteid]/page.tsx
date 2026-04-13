import Footer from "@/components/footer";
import Header from "@/components/header";
import prisma from "@/lib/prisma";
import { Space_Grotesk } from "next/font/google";
import ReactMarkdown from "react-markdown";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600"],
});

export default async function Note({
  params,
}: {
  params: Promise<{ noteid: string }>;
}) {
  const { noteid } = await params;

  const note = await prisma.note.findUnique({
    where: { id: noteid },
    include: { user: true },
  });

  if (!note) {
    return <div>Note not found</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      
      <Header />

      {/* Main content */}
      <main className="grow">
        <article className="max-w-3xl mx-auto px-6 py-10">
          
          {/* Title */}
          <h1
            className={`${spaceGrotesk.className} text-3xl sm:text-4xl font-bold tracking-tight text-gray-900`}
          >
            {note.title}
          </h1>

          {/* Author + Date */}
          <div className="flex items-center gap-3 mt-4 text-sm text-gray-500">
            <span>By {note.user?.name}</span>
            <span>•</span>
            <span>{note.createdAt.toDateString()}</span>
          </div>

          {/* Content */}
          <div className="mt-8 space-y-6 text-gray-800 leading-7">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold mt-10">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-semibold mt-8">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold mt-6">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="text-lg leading-relaxed">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc pl-6 space-y-2">{children}</ul>
                ),
                li: ({ children }) => <li>{children}</li>,
              }}
            >
              {note.content}
            </ReactMarkdown>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}