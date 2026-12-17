import { useAppDispatch } from "../app/hooks";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { firebaseAuth, firebaseDB, usersRef } from "../utils/firebaseConfig";
import { FcGoogle } from "react-icons/fc";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { setToast, setUserStatus } from "../app/slices/AppSlice";
function Login() {
  const dispatch = useAppDispatch();

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const {
        user: { email, uid },
      } = await signInWithPopup(firebaseAuth, provider);

      if (email) {
        const firestoreQuery = query(usersRef, where("uid", "==", uid));
        const fetchedUser = await getDocs(firestoreQuery);
        if (fetchedUser.docs.length === 0) {
          await addDoc(collection(firebaseDB, "users"), {
            uid,
            email,
          });
        }
        dispatch(setUserStatus({ email }));
      }
    } catch (error: any) {
      const code = error?.code ?? "auth/unknown";
      if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
        if (code === "auth/invalid-api-key") {
          dispatch(
            setToast(
              "Login failed: invalid Firebase API key. Update REACT_APP_FIREBASE_* in .env with the credentials of your Firebase project."
            )
          );
        } else {
          dispatch(setToast(`Login failed (${code}). Please try again.`));
        }
      }
      console.error(code, error?.message);
    }
  };

  return (
    <div className="login">
      <button onClick={handleLogin} className="login-btn">
        <FcGoogle /> Login with Google
      </button>
    </div>
  );
}

export default Login;
