import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import styles from "./AuthGate.module.css";

export default function AuthGate() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignUp = async () => {
    try {
      setMessage("");
      await signUp(email, password, name);
    } catch (error) {
      setMessage("Sign up failed. Check your email and password.");
    }
  };

  const handleSignIn = async () => {
    try {
      setMessage("");
      await signIn(email, password);
    } catch (error) {
      setMessage("Login failed. Check your credentials.");
    }
  };

  return (
    <section className={styles.screen}>
      <div className={styles.frame}>
        <div className={styles.ornament} aria-hidden="true" />
        <div className={styles.header}>
          <span className={styles.om}>ॐ</span>
          <p className={styles.kicker}>Sanskrit Research Portal</p>
          <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className={styles.subtitle}>
            {mode === "login"
              ? "Log in to continue your research journey."
              : "Fill in your details to begin."}
          </p>
        </div>
        <div className={styles.form}>
          {mode === "signup" && (
            <label>
              Full name
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
              />
            </label>
          )}
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Minimum 6 characters"
            />
          </label>
        </div>
        <div className={styles.actions}>
          {mode === "login" ? (
            <button type="button" onClick={handleSignIn}>
              Log in
            </button>
          ) : (
            <button type="button" onClick={handleSignUp}>
              Create account
            </button>
          )}
        </div>
        {message && <p className={styles.message}>{message}</p>}
        <div className={styles.toggle}>
          {mode === "login" ? (
            <button type="button" onClick={() => setMode("signup")}>
              No account? Create one
            </button>
          ) : (
            <button type="button" onClick={() => setMode("login")}>
              Already have an account? Log in
            </button>
          )}
        </div>
        <p className={styles.note}>
          Your notes and faculty comments are saved to your account.
        </p>
      </div>
    </section>
  );
}
