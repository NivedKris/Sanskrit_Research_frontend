import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import UserAvatar from "./UserAvatar.jsx";
import styles from "./MobileHeader.module.css";

export default function MobileHeader() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.om}>ॐ</span>
        <span className={styles.title}>Sanskrit Research Portal</span>
      </div>
      <div className={styles.actions}>
        {user && (
          <button type="button" className={styles.avatarButton} onClick={() => setOpen(!open)}>
            <UserAvatar name={user.displayName || user.email} photoURL={user.photoURL} size={34} />
          </button>
        )}
        {open && (
          <div className={styles.menu}>
            <div className={styles.menuText}>
              Signed in as
              <strong>{user?.displayName || user?.email}</strong>
            </div>
            <Link to="/notes" className={styles.menuLink}>
              My Notes
            </Link>
            <button type="button" onClick={signOut} className={styles.signOut}>
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
