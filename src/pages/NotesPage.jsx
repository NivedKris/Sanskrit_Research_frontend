import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getNotes, saveNotes } from "../utils/storage.js";
import { formatTimestamp } from "../utils/date.js";
import styles from "./NotesPage.module.css";

export default function NotesPage() {
  const { user, signIn } = useAuth();
  const [notes, setNotes] = useState("");
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    if (user) {
      setNotes(getNotes());
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      return;
    }

    const timer = setTimeout(() => {
      saveNotes(notes);
      setLastSaved(new Date());
    }, 500);

    return () => clearTimeout(timer);
  }, [notes, user]);

  const handleExport = () => {
    const blob = new Blob([notes], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "sanskrit-research-notes.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (!user) {
    return (
      <section className={styles.wrapper}>
        <div className={styles.card}>
          <h1>My Notes</h1>
          <p>Sign in to access your personal research notes.</p>
          <button type="button" onClick={signIn}>
            Sign in with Google
          </button>
          <Link to="/" className={styles.back}>
            Return to the portal
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <h1>My Notes</h1>
        <p>Write your personal research notes here...</p>
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Write your personal research notes here..."
        />
        <div className={styles.actions}>
          <button type="button" onClick={handleExport}>
            Export as .txt
          </button>
          <span>
            {lastSaved ? `Last saved ${formatTimestamp(lastSaved)}` : "Not saved yet"}
          </span>
        </div>
        <Link to="/" className={styles.back}>
          Return to the portal
        </Link>
      </div>
    </section>
  );
}
