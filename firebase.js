import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBNf3pjhT8S9l4SXHGZ38lITSfs7valn_I",
  authDomain: "mochi-7bfa7.firebaseapp.com",
  projectId: "mochi-7bfa7",
  storageBucket: "mochi-7bfa7.firebasestorage.app",
  messagingSenderId: "796477118793",
  appId: "1:796477118793:web:cd0f2daa07972eef7b6298",
  measurementId: "G-D47WPK9MXG"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.addEventListener("DOMContentLoaded", () => {
  const signupBtn = document.getElementById("signUpButton");

  if (signupBtn) {
    signupBtn.addEventListener("click", async (e) => {
      e.preventDefault();

      const email = document.getElementById("inputEmail").value;
      const password = document.getElementById("inputPass").value;

      try {
        await createUserWithEmailAndPassword(auth, email, password);
        window.location.href = "index.html";
      } catch (error) {
        console.error(error);
      }
    });
  }

  const logBtn = document.getElementById("log-tit");
  const signUpCard = document.getElementById("signUpCard");
  const loginCard = document.getElementById("loginCard");

  if (logBtn && signUpCard && loginCard) {
    logBtn.addEventListener("click", () => {
      console.log('ldkkde')
      signUpCard.style.display = "none";
      loginCard.style.display = "flex";
    });
  }
});