import React from "react";
import { useAuth } from "../context/AuthContext.jsx";
import styles from "./GreetingBanner.module.css";

export default function GreetingBanner() {
  const { user } = useAuth();
  const firstName = user?.displayName?.split(" ")[0] || "Scholar";

  return (
    <section className={styles.banner}>
      <div className={styles.inner}>
        <span className={styles.om}>ॐ</span>
        <div>
          <p className={styles.greeting}>ॐ स्वागतम्, {firstName}</p>
          <p className={styles.subtext}>
            आपका शोध-अंगन तैयार है। आइए नए निष्कर्षों की ओर बढ़ें।
          </p>
        </div>
      </div>
    </section>
  );
}
