import React from "react";
import LotusDivider from "./LotusDivider.jsx";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="overview">
      <div className={styles.inner}>
        <div className={styles.watermark} aria-hidden="true" />
        <h1 className={styles.title}>
          Computational Linguistics
          <span className={styles.subtitle}>& Sanskrit</span>
        </h1>
        <p className={styles.lede}>
          A structured research roadmap across 10 topics — from foundational NLP to
          Quantum ML.
        </p>
        <div className={styles.pills}>
          <span>10 Research Topics</span>
          <span>5 Tiers</span>
          <span>1 Language</span>
        </div>
        <LotusDivider />
        <p className={styles.copy}>
          Each topic below is designed around Sanskrit's unique grammatical rigidity,
          Paninian morphology, semantic precision, and symbolic reasoning
          compatibility. Click any topic card to explore full research details.
          Faculty advisors can leave comments directly on each topic.
        </p>
      </div>
    </section>
  );
}
