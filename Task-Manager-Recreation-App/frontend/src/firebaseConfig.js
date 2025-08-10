import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB_NVEa-HwgzRscZmqnYJv6QoZR0w8EmWk",
  authDomain: "task-manager-recreation-app.firebaseapp.com",
  projectId: "task-manager-recreation-app",
  storageBucket: "task-manager-recreation-app.firebasestorage.app",
  messagingSenderId: "904889347133",
  appId: "1:904889347133:web:66904d3e5ea9e281d64e54"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;