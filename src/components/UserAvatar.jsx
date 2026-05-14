import React from "react";
import styles from "./UserAvatar.module.css";

function getInitials(name) {
  if (!name) {
    return "SR";
  }

  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

export default function UserAvatar({ name, photoURL, size = 36 }) {
  if (photoURL) {
    return (
      <img
        src={photoURL}
        alt={name || "User"}
        className={styles.avatar}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div className={styles.fallback} style={{ width: size, height: size }}>
      {getInitials(name)}
    </div>
  );
}
