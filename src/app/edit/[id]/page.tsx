import prisma from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";
import EditNote from "./editForm";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default async function EditPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { userId } = await auth();
  const note = await prisma.note.findUnique({
    where: {
      id: id,
    },
    include: {
      user: true,
    },
  });
   if (!note || note.user.clerkUserId !== userId) {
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
    <EditNote data={note} id={id}/>
     
  )
}
