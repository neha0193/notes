import prisma from "@/lib/prisma";
import { auth, currentUser } from '@clerk/nextjs/server'

export async function POST(req: Request) {

    const { userId } = await auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const clerkUser = await currentUser();
    const email = clerkUser?.emailAddresses[0]?.emailAddress;

    const body = await req.json();

    const dbUser = await prisma.user.upsert({
        where: { clerkUserId: userId },
        update: {
            email: email ?? "",
            name: clerkUser?.firstName ?? "",
        },
        create: {
            clerkUserId: userId,
            email: email ?? "",
            name: clerkUser?.firstName ?? "",
        }
    });
    const note = await prisma.note.create({
        data: {
            title: body.title,
            content: body.content,
            userId: dbUser.id
        }
    });

    return Response.json(note);

}

