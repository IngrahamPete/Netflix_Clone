import { getFirestore, collection, addDoc } from "firebase/firestore";
import { initializeApp } from "firebase/app";

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,signOut} from "firebase/auth";
import { toast } from "react-toastify";

const firebaseConfig = JSON.parse(import.meta.env.VITE_FIREBASE_CONFIG || '{}');

const app = initializeApp(firebaseConfig);

const auth=getAuth(app);
const db=getFirestore(app);

const signup=async (name,email,password)=>{
    try
    {
        const { user } = await createUserWithEmailAndPassword(auth, email, password);
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name: name,
            email: email,
            authProvider:'local',

        });
    }catch(error) {
        toast.error(error.message || 'Account request failed');
    }
}

const signin=async (email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password);
    }catch(error){
        toast.error(error.message || 'Account request failed');
    }
}
const logout=async ()=>{
   return signOut(auth);

}

export { app, auth, db, signup, signin, logout };
