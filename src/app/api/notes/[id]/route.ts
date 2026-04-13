import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }>;}
) {
    const {id} = await params;

    console.log("ID:", id);

    const { userId } = await auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const { title, content } = await req.json();

    const note = await prisma.note.findUnique({
        where: { 
            id: id,
         },
        include: { user: true, },
    });

    if (!note || note.user.clerkUserId !== userId) {
        return new Response("Forbidden", { status: 403 });
    }

    const updated = await prisma.note.update({
        where: { id: id },
        data: { title, content },
    });

    return Response.json(updated);
}