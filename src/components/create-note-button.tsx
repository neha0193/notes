"use client";
import { useRouter } from "next/navigation";

export default function CreateNoteButton() {
  const router = useRouter();
  return (
    <button
      className="mt-6 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
      onClick={() => router.push("/create-note")}
    >
      Create Note
    </button>
  );
}
