import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <span>Sanskrit × Computational Linguistics Research Portal</span>
        <svg width="40" height="22" viewBox="0 0 34 18" aria-hidden="true">
          <path d="M17 16 C12 13 10 10 11 6 C14 7 16 10 17 16 Z" />
          <path d="M17 16 C22 13 24 10 23 6 C20 7 18 10 17 16 Z" />
          <path d="M17 16 C9 13 7 9 7 5 C11 6 15 9 17 16 Z" />
          <path d="M17 16 C25 13 27 9 27 5 C23 6 19 9 17 16 Z" />
          <circle cx="17" cy="15" r="3" />
        </svg>
        <span>Built for academic research advisory</span>
      </div>
      <div className={styles.bottom}>
        10 Research Topics · 5 Tiers · Paninian Grammar · Quantum Frontier
      </div>
    </footer>
  );
}
