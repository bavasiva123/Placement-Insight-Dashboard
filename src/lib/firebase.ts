// src/lib/firebase.ts

// 1. Import only what you need:
import { initializeApp } from 'firebase/app';
import { getAuth }      from 'firebase/auth';
import { getDatabase }  from 'firebase/database';

// 2. Paste your actual Firebase config here:
const firebaseConfig = {
  apiKey: "AIzaSyBw5B2Q5N5A4CgGmmcMwi-3ea1y8E2Nwpc",
  authDomain: "placement-dashboard-3aa7e.firebaseapp.com",
  databaseURL: "https://placement-dashboard-3aa7e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "placement-dashboard-3aa7e",
  storageBucket: "placement-dashboard-3aa7e.appspot.com",   // ends with .appspot.com
  messagingSenderId: "334297412871",
  appId: "1:334297412871:web:5076b006173717a41101a2"
};

// 3. Initialize Firebase:
const app = initializeApp(firebaseConfig);

// 4. Export auth and database:
export const auth = getAuth(app);
export const db   = getDatabase(app);

export default app;
