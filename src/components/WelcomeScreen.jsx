import React, { useEffect, useState } from "react";
import styles from "./WelcomeScreen.module.css";

export default function WelcomeScreen({ name, onDone }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFade(true), 2200);
    const doneTimer = setTimeout(() => onDone(), 2600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div className={`${styles.overlay} ${fade ? styles.fade : ""}`}>
      <div className={styles.centered}>
        <div className={styles.om}>ॐ</div>
        <p className={styles.welcome}>स्वागतम्, {name}</p>
        <p className={styles.subtext}>Your research haven is ready.</p>
      </div>
    </div>
  );
}
