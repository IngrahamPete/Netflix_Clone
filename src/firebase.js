// Import the functions you need from the SDKs you need

import { getFirestore, collection, addDoc } from "firebase/firestore"; // ✅ ADD THIS LINE
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,signOut} from "firebase/auth";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDVUkYOfQ5KWCeFK4tQa22Vnf_nX5VbKxo",
  authDomain: "netflix-clone-8aa2c.firebaseapp.com",
  projectId: "netflix-clone-8aa2c",
  storageBucket: "netflix-clone-8aa2c.firebasestorage.app",
  messagingSenderId: "747937882749",
  appId: "1:747937882749:web:1d2069b5187dcf50bf4714",
  measurementId: "G-S1ZL2CPBQV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app);
const db=getFirestore(app);

//Sing up function to create a new user
const signup=async (name,email,password)=>{
    try
    {
         await createUserWithEmailAndPassword(auth,email,password);
        const user = res.user; 
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name: name,
            email: email,
            authProvider:'local',
    
        });
    }catch(error) {
        alert(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

// Sign in function to authenticate a user
const signin=async (email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password);
    }catch(error){
        alert(error);
        toast.error(error.code.split('/')[1].split('-').join(" ")); // Format error message
    }
}
const logout=async ()=>{
   signOut(auth);

}

export { app, auth, db, signup, signin, logout };