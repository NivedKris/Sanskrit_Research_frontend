import React from "react";
import styles from "./LotusDivider.module.css";

export default function LotusDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <span />
      <svg width="34" height="18" viewBox="0 0 34 18">
        <path d="M17 16 C12 13 10 10 11 6 C14 7 16 10 17 16 Z" />
        <path d="M17 16 C22 13 24 10 23 6 C20 7 18 10 17 16 Z" />
        <path d="M17 16 C9 13 7 9 7 5 C11 6 15 9 17 16 Z" />
        <path d="M17 16 C25 13 27 9 27 5 C23 6 19 9 17 16 Z" />
        <circle cx="17" cy="15" r="3" />
      </svg>
      <span />
    </div>
  );
}
