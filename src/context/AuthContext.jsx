import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const firebaseConfig = {
  apiKey: "AIzaSyDx2qLuLRXmEVLDCOVZRUhj0_mFs1SDv4g",
  authDomain: "community-app-bd35e.firebaseapp.com",
  projectId: "community-app-bd35e",
  storageBucket: "community-app-bd35e.firebasestorage.app",
  messagingSenderId: "686669544548",
  appId: "1:686669544548:web:b8162ac9ebd12478b77371",
  measurementId: "G-B0F2SK957N"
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
