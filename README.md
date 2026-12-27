# ShineDrive

Car wash and detailing booking website for Gombak, Selangor. This is a university prototype: it uses sample data and takes no real payments.

Built with React, Vite, Tailwind CSS and Firebase (Firestore and Auth).

## Setup

1. Run `npm install`.
2. In the Firebase console, create a project with a web app, a Firestore database and the Email/Password sign-in method.
3. Copy `.env.example` to `.env.local` and fill in the web app settings.
4. Paste `firestore.rules` into Firestore > Rules and publish.
5. Run `npm run dev`.

## Add a staff account

1. In Authentication > Users, add a user and copy the user's UID.
2. In Firestore, create a document in `admins` with that UID as its document ID.
3. Log in at `/admin`.

## Deploy to Vercel

Import the project and add the variables from `.env.example` in the project settings.
