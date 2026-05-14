import React from "react";
import styles from "./TierSelector.module.css";

const tiers = [
  { value: "all", label: "All Tiers" },
  { value: 1, label: "Tier I — Foundational" },
  { value: 2, label: "Tier II — Morphology & KG" },
  { value: 3, label: "Tier III — Hybrid AI" },
  { value: 4, label: "Tier IV — LLMs & Agents" },
  { value: 5, label: "Tier V — Quantum Frontier" }
];

export default function TierSelector({ onSelect, onBack }) {
  return (
    <section className={styles.screen}>
      <button type="button" className={styles.back} onClick={onBack}>
        ← Back to Overview
      </button>
      <div className={styles.card}>
        <h2>Select a tier</h2>
        <p>
          Choose a pathway depth. You can switch anytime or view all tiers together.
        </p>
        <div className={styles.list}>
          {tiers.map((tier) => (
            <button key={tier.label} type="button" onClick={() => onSelect(tier.value)}>
              {tier.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
