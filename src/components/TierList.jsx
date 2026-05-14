import React from "react";
import TopicCard from "./TopicCard.jsx";
import styles from "./TierList.module.css";

const tierLabels = {
  all: "All Tiers",
  1: "Tier I — Foundational",
  2: "Tier II — Morphology & KG",
  3: "Tier III — Hybrid AI",
  4: "Tier IV — LLMs & Agents",
  5: "Tier V — Quantum Frontier"
};

export default function TierList({
  tier,
  topics,
  onBack,
  onCommentsChange,
  onJumpTo,
  expandedId,
  onToggle,
  commentsVersion
}) {
  return (
    <section className={styles.screen}>
      <div className={styles.header}>
        <button type="button" className={styles.back} onClick={onBack}>
          ← Tier selection
        </button>
        <h2>{tierLabels[tier]}</h2>
      </div>
      <div className={styles.stack}>
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            expanded={expandedId === topic.id}
            onToggle={() => onToggle(topic.id)}
            onJumpToComments={() => {
              onToggle(topic.id);
              onJumpTo(topic.id);
            }}
            onCommentsChange={onCommentsChange}
            commentsVersion={commentsVersion}
          />
        ))}
      </div>
    </section>
  );
}
