import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import UserAvatar from "./UserAvatar.jsx";
import styles from "./NavBar.module.css";

const navLinks = [
  { label: "Overview", target: "overview" },
  { label: "Tier I", target: "tier-i" },
  { label: "Tier II", target: "tier-ii" },
  { label: "Tier III", target: "tier-iii" },
  { label: "Tier IV", target: "tier-iv" },
  { label: "Tier V", target: "tier-v" }
];

export default function NavBar() {
  const { user, signIn, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const handleAnchor = (target) => {
    if (location.pathname !== "/") {
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <span className={styles.om}>ॐ</span>
        <span className={styles.title}>Sanskrit Research Portal</span>
      </div>
      <div className={styles.links}>
        {navLinks.map((link) => (
          <button
            key={link.label}
            type="button"
            onClick={() => handleAnchor(link.target)}
            className={styles.linkButton}
          >
            {link.label}
          </button>
        ))}
        <Link className={styles.notesLink} to="/notes">
          My Notes
        </Link>
      </div>
      <div className={styles.auth}>
        {!user ? (
          <button className={styles.signIn} type="button" onClick={signIn}>
            Sign in
          </button>
        ) : (
          <div className={styles.avatarWrap}>
            <button
              className={styles.avatarButton}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <UserAvatar
                name={user.displayName || user.email}
                photoURL={user.photoURL}
                size={34}
              />
            </button>
            {menuOpen && (
              <div className={styles.menu}>
                <div className={styles.menuText}>
                  Signed in as
                  <strong>{user.displayName || user.email}</strong>
                </div>
                <button type="button" onClick={signOut} className={styles.signOut}>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
