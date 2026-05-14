import React, { useEffect, useState } from "react";
import styles from "./LoadingScreen.module.css";

const VISIT_KEY = "srp_has_visited";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem(VISIT_KEY);
    if (hasVisited) {
      return;
    }

    setVisible(true);

    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 2500);

    const hideTimer = setTimeout(() => {
      setVisible(false);
      localStorage.setItem(VISIT_KEY, "true");
    }, 2900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className={`${styles.overlay} ${fading ? styles.fade : ""}`}>
      <div className={styles.centered}>
        <div className={styles.om}>ॐ</div>
        <div className={styles.subtext}>संस्कृत अनुसंधान</div>
        <svg
          className={styles.lotus}
          width="120"
          height="60"
          viewBox="0 0 120 60"
          aria-hidden="true"
        >
          <g className={styles.petalGroup}>
            <path d="M60 52 C48 44 44 34 46 22 C56 28 60 38 60 52 Z" />
            <path d="M60 52 C72 44 76 34 74 22 C64 28 60 38 60 52 Z" />
            <path d="M60 52 C40 46 30 34 30 20 C46 24 56 32 60 52 Z" />
            <path d="M60 52 C80 46 90 34 90 20 C74 24 64 32 60 52 Z" />
            <path d="M60 52 C52 44 52 32 60 18 C68 32 68 44 60 52 Z" />
          </g>
          <circle cx="60" cy="50" r="6" className={styles.center} />
        </svg>
        <div className={styles.progress}>
          <div className={styles.progressFill} />
        </div>
      </div>
    </div>
  );
}
