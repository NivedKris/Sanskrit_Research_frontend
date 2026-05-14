import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

function ensureFirebase() {
  if (!window.firebase) {
    return null;
  }

  if (!window.firebase.apps || !window.firebase.apps.length) {
    window.firebase.initializeApp(firebaseConfig);
  }

  return window.firebase;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const firebase = ensureFirebase();
    if (!firebase) {
      setReady(true);
      return;
    }

    const unsubscribe = firebase.auth().onAuthStateChanged((nextUser) => {
      setUser(nextUser);
      setReady(true);
    });

    return () => unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      signIn: async (email, password) => {
        const firebase = ensureFirebase();
        if (!firebase) {
          return;
        }
        if (email && password) {
          await firebase.auth().signInWithEmailAndPassword(email, password);
        }
      },
      signUp: async (email, password, displayName) => {
        const firebase = ensureFirebase();
        if (!firebase) {
          return;
        }
        if (email && password) {
          const credential = await firebase
            .auth()
            .createUserWithEmailAndPassword(email, password);
          if (displayName && credential?.user) {
            await credential.user.updateProfile({ displayName });
          }
        }
      },
      signOut: async () => {
        const firebase = ensureFirebase();
        if (!firebase) {
          return;
        }
        await firebase.auth().signOut();
      }
    }),
    [user, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
