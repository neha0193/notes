- what we are building : a notes app with clerk authentication database and crud operations 
- went to clerk and login there started a new application and went through docs 
- npm install @clerk/nextjs
- followed all instructions in clerk site for setup which are ..
- setting up clerk api keys on .env 
- making up a proxy.ts file src folder 
- adding clerk provider in layout 
- running project and seeing my first user 
***************************************************************************************************
- went to prisma site and login 
- created a new project went thorugh prisma guides for next js 
- https://www.prisma.io/docs/guides/frameworks/nextjs
- npm install prisma tsx @types/pg --save-dev
- npm install @prisma/client @prisma/adapter-pg dotenv pg
- npx prisma init --output ../src/generated/prisma ...Once installed, initialize Prisma in your project
- changes made to .env file for database url taken from the prisma site connecting database 
- (Create a Prisma Postgres database and replace the generated DATABASE_URL in your .env file with the postgres://... connection string from the CLI output:)
- npx create-db
- In the prisma/schema.prisma file, added models for database
- Add dotenv to prisma.config.ts (not really added anything )
- Run migrations and generate Prisma Client
- npx prisma migrate dev --name init
- npx prisma generate
- seed the database !
- created a new file seed.ts in prisma directory 
- updated prisma.config.ts seed: `tsx prisma/seed.ts`, 
- run the seed script : npx prisma db seed
- open prisma studio to inspect your data: npx prisma studio
- Now that you have a database with some initial data, you can set up Prisma Client and connect it to your database.
- At the root of your project, create a new lib directory and add a prisma.ts file to it.
- add the following code to your lib/prisma.ts file: (https://www.prisma.io/docs/guides/frameworks/nextjs)
***************************************************************************************************
- create a basic pen paper design or any design how you want to make your notes app to look like ! 
- 2 home pages based on whether the user has logged in or not 
- cleared global.css , edited layout.tsx and updated page.tsx to show content based on weather the user has logged in or not 
- created api/route.ts for posting data in database 
- created a form type for logged in users to create notes and save them !
- created all the main pages or routes with the functioning but not good ui 
- first done [noteid]/page .tsx which take note table and based on id note is there : here there is no auth 
- as note can be shared too 
- there is also a /user page in which all the notes is there ui need to be updated .. also. from this page we can edit the note or delete it from the database 
- there is another route which is edit / [id ].. which checks auth and give the actual user permision to edit the note 
- also created update patch function in api /notes /[id]
- also made action.ts for delete action to delete the note from database 






echo "# notes" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin 
git push -u origin main

later..
git remote add origin 
git branch -M main
git push -u origin main