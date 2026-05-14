import React from "react";
import styles from "./MobileOverview.module.css";

export default function MobileOverview({ onChooseTier, onShowNotes }) {
  return (
    <section className={styles.screen}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.kicker}>Research Journey</div>
          <h1>Computational Linguistics</h1>
          <p className={styles.subtitle}>& Sanskrit</p>
          <p className={styles.lede}>
            Enter a quiet archive of research paths. Each tier is a step deeper into
            language, logic, and computation, from foundations to the quantum frontier.
          </p>
          <div className={styles.actions}>
            <button type="button" onClick={onChooseTier}>
              Choose a Tier
            </button>
            <button type="button" className={styles.secondary} onClick={onShowNotes}>
              My Notes
            </button>
          </div>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.omSeal}>ॐ</div>
          <div className={styles.lotusMark} />
        </div>
      </div>
      <div className={styles.panelRow}>
        <div className={styles.panel}>
          <h2>How it works</h2>
          <ol>
            <li>Pick a tier that matches your depth and timeline.</li>
            <li>Open a topic to see the full roadmap.</li>
            <li>Add faculty-style comments and notes.</li>
          </ol>
        </div>
        <div className={styles.panel}>
          <h2>At a glance</h2>
          <div className={styles.points}>
            <div>
              <span>5</span>
              <p>Tiered pathways</p>
            </div>
            <div>
              <span>10</span>
              <p>Research topics</p>
            </div>
            <div>
              <span>1</span>
              <p>Language focus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
