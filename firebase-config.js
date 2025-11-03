// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDt5pGYyFmJsEl9FCDhQSmV4QEaWzUVbYc",
  authDomain: "sm-panel-8c86a.firebaseapp.com",
  databaseURL: "https://sm-panel-8c86a-default-rtdb.firebaseio.com",
  projectId: "sm-panel-8c86a",
  storageBucket: "sm-panel-8c86a.firebasestorage.app",
  messagingSenderId: "15770762595",
  appId: "1:15770762595:web:89d29a35854c41aa0ce756",
  measurementId: "G-K698RJK6RJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };