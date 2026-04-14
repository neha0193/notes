"use client";

import { deleteNote } from "../actions";
import { toast } from "react-toastify";
import { useTransition } from "react";
import { useRouter } from "next/navigation";

export default function DeleteNote({ data }: { data: string }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    const confirmDelete = confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    startTransition(async () => {
      try {
        await deleteNote(data); // ✅ actually delete
        toast.success("Note deleted successfully!");

        router.refresh(); // ✅ refresh list
      } catch {
        toast.error("Failed to delete note");
      }
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-red-600 hover:underline text-sm font-semibold"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}