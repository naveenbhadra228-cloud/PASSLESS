import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import {
    getAuth,
    sendSignInLinkToEmail,
    isSignInWithEmailLink,
    signInWithEmailLink,
    GoogleAuthProvider,
    signInWithPopup,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

// Replace these values with your actual Firebase configuration
const firebaseConfig = {
    apiKey:  "AIzaSyBkUi55tsm2J_a2I2Y9vPqWoD4CmtokTb4",
    authDomain: "death-of-the-password.firebaseapp.com",
    projectId: "death-of-the-password",
    storageBucket: "death-of-the-password.firebasestorage.app",
    messagingSenderId: "542277750027",
    appId: "1:542277750027:web:23b9695d9f5e4b89b6260e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


onAuthStateChanged(auth, (user) => {
    const dashboard = document.getElementById("dashboard");

    if (user) {
        dashboard.style.display = "block";
        document.getElementById("userEmail").textContent = user.email;
    } else {
        dashboard.style.display = "none";
    }
});
const logoutButton = document.getElementById("logoutBtn");

logoutButton.addEventListener("click", async () => {
    try {
        await signOut(auth);
        alert("You have logged out successfully!");
    } catch (error) {
        console.error(error);
    }
});
const googleProvider = new GoogleAuthProvider();

const googleButton = document.getElementById("googleLoginBtn");
console.log("Google button connected:",googleButton);

googleButton.addEventListener("click", async () => {
    try {
        await signInWithPopup(auth, googleProvider);
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});