// import { PrismaClient } from "../src/generated/prisma/client";
// import { PrismaPg } from "@prisma/adapter-pg";
// import "dotenv/config";

// const adapter = new PrismaPg({
//   connectionString: process.env.DATABASE_URL,
// });

// const prisma = new PrismaClient({
//   adapter,
// });

// async function main() {
//   console.log("🌱 Seeding database...");

//   // 👤 Create Users (simulate Clerk users)
//   const user1 = await prisma.user.upsert({
//     where: { clerkUserId: "clerk_user_1" },
//     update: {},
//     create: {
//       clerkUserId: "clerk_user_1",
//       email: "user1@test.com",
//       name: "User One",
//     },
//   });

//   const user2 = await prisma.user.upsert({
//     where: { clerkUserId: "clerk_user_2" },
//     update: {},
//     create: {
//       clerkUserId: "clerk_user_2",
//       email: "user2@test.com",
//       name: "User Two",
//     },
//   });

//   // 📝 Create Notes for User 1
//   await prisma.note.createMany({
//     data: [
//       {
//         title: "First Note",
//         content: "This is my first note 🚀",
//         userId: user1.id,
//       },
//       {
//         title: "Second Note",
//         content: "Learning Prisma is fun 😎",
//         userId: user1.id,
//       },
//     ],
//   });

//   // 📝 Create Notes for User 2
//   await prisma.note.createMany({
//     data: [
//       {
//         title: "User2 Note 1",
//         content: "Different user, different notes",
//         userId: user2.id,
//       },
//       {
//         title: "User2 Note 2",
//         content: "Clerk auth working nicely 🔥",
//         userId: user2.id,
//       },
//     ],
//   });

//   console.log("✅ Seeding completed");
// }

// main()
//   .catch((e) => {
//     console.error("❌ Error while seeding:", e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });