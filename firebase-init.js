import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyCiLG49kEXXp3jpdxVklSy-kvBuot67poY",
  authDomain: "kalkulationsbeispiele.firebaseapp.com",
  projectId: "kalkulationsbeispiele",
  storageBucket: "kalkulationsbeispiele.firebasestorage.app",
  messagingSenderId: "37818896345",
  appId: "1:37818896345:web:355d0107c50757275f13c8"
};

const app = initializeApp(firebaseConfig);

export { app };
