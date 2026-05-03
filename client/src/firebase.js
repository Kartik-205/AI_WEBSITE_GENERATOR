// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: "genwebai-dbb06.firebaseapp.com",
//   projectId: "genwebai-dbb06",
//   storageBucket: "genwebai-dbb06.firebasestorage.app",
//   messagingSenderId: "991900800026",
//   appId: "1:991900800026:web:84b905ccab6e1ea2c16da3"
// };
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "genwebai-d8535.firebaseapp.com",
  projectId: "genwebai-d8535",
  storageBucket: "genwebai-d8535.firebasestorage.app",
  messagingSenderId: "965954946449",
  appId: "1:965954946449:web:82356076ee494cfd77c630"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}
