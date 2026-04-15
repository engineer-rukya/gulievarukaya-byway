import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyALi-yznV83Fz74cPNsMlcnjHhC0AuBhhg",
  authDomain: "project-57b39.firebaseapp.com",
  projectId: "project-57b39",
  storageBucket: "project-57b39.firebasestorage.app",
  messagingSenderId: "332358577648",
  appId: "1:332358577648:web:918eff0c704a6780b58135",
  measurementId: "G-1WDXQ99YLX"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

console.log("Firebase initialized successfully.");
export default firebaseConfig;