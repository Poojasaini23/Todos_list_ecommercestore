import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { addDoc, collection, getFirestore } from 'firebase/firestore';
import { toast } from 'react-toastify';

const firebaseConfig = {
  apiKey: "AIzaSyDgpqGMwZ35gV7Sh3J-RLxhN8PGTi_nsQo",
  authDomain: "netflix-clone-2bc9a.firebaseapp.com",
  projectId: "netflix-clone-2bc9a",
  storageBucket: "netflix-clone-2bc9a.firebasestorage.app",
  messagingSenderId: "699134924984",
  appId: "1:699134924984:web:870fe92288658608bcbc4d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name, email, password)=>{
    try {
       const res =  await createUserWithEmailAndPassword(auth, email, password);
       const user = res.user;
       await addDoc(collection(db, "user"), {
        uid: user.uid,
        name,
        authProvider: "local",
        email,
       })
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}


const login = async (email, password)=> {
 try {
   await signInWithEmailAndPassword(auth, email, password);
 } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
 }
}

const logout = ()=>{
    signOut(auth);
}

export {auth, db, login, signUp, logout};