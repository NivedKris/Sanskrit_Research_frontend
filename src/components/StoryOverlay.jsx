import React, { useEffect, useState } from "react";
import styles from "./StoryOverlay.module.css";

export default function StoryOverlay({ onDone }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFade(true), 2600);
    const doneTimer = setTimeout(() => onDone(), 3200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div className={`${styles.overlay} ${fade ? styles.fade : ""}`}>
      <div className={styles.card}>
        <p className={styles.act}>Act I</p>
        <h2>The Sanskrit Path</h2>
        <p>
          You enter a quiet archive of research paths. Each tier is a step deeper
          into language, logic, and computation. Choose your depth, and the path
          unfolds.
        </p>
      </div>
    </div>
  );
}
