Supstagram — Final package

This bundle contains two backend options and a frontend:

- server-firebase/  (Express + Firebase Admin)
- server-mongo/     (Express + Mongoose)
- public/           (frontend single-page app)

HOW TO RUN (Firebase)
1. cd server-firebase
2. npm install
3. add firebase-admin.json (service account) in server-firebase/
4. set FIREBASE_BUCKET and FIREBASE_PROJECT_ID in .env or environment
5. npm run dev

HOW TO RUN (Mongo)
1. cd server-mongo
2. npm install
3. set MONGO_URI in .env or environment
4. npm run dev

Frontend
- Open http://localhost:4000 (firebase) or http://localhost:5000 (mongo) after running server
- Edit public/app.js to plug in Firebase client SDK if using Firebase auth

Notes:
- This is a developer bundle. Replace placeholders with your Firebase project details before deploying.
