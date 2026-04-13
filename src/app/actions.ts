"use server";

import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function deleteNote(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const note = await prisma.note.findUnique({
    where: { id },
    include: { user: true },
  });

  if (!note || note.user.clerkUserId !== userId) {
    throw new Error("Not allowed");
  }

  await prisma.note.delete({
    where: { id },
  });
}