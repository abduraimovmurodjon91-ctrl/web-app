import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

// sign up

export const signup = async (
  email: string,
  password: string,
  fullName: string,
) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);

  await setDoc(doc(db, "users", result.user.uid), {
    fullName: fullName,
    email: email,
    photoURl: "",
    createAt: new Date(),
  });

  return result.user;
};

// login

export const login = async (email: string, password: string) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

// logout

export const logout = async () => {
  await signOut(auth);
};
