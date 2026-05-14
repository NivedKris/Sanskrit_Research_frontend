import React from "react";
import styles from "./TierTabs.module.css";

const tabs = [
  { label: "All", value: "all" },
  { label: "Tier I — Foundational", value: 1 },
  { label: "Tier II — Morphology & KG", value: 2 },
  { label: "Tier III — Hybrid AI", value: 3 },
  { label: "Tier IV — LLMs & Agents", value: 4 },
  { label: "Tier V — Quantum Frontier", value: 5 }
];

export default function TierTabs({ activeTier, onChange }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            className={`${styles.tab} ${activeTier === tab.value ? styles.active : ""}`}
            onClick={() => onChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
