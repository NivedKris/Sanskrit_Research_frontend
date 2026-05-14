import React, { useEffect, useState } from "react";
import CommentsSection from "./CommentsSection.jsx";
import { fetchCommentCount } from "../utils/api.js";
import styles from "./TopicCard.module.css";

const tierColors = {
  1: "#c8922a",
  2: "#5a8a6a",
  3: "#8a6a5a",
  4: "#6a7a8a",
  5: "#9a7a9a"
};

export default function TopicCard({
  topic,
  expanded,
  onToggle,
  onJumpToComments,
  onCommentsChange,
  commentsVersion
}) {
  const [commentCount, setCommentCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    fetchCommentCount(topic.id)
      .then((count) => {
        if (mounted) {
          setCommentCount(count);
        }
      })
      .catch(() => {
        if (mounted) {
          setCommentCount(0);
        }
      });

    return () => {
      mounted = false;
    };
  }, [topic.id, commentsVersion]);

  return (
    <article
      id={`card-${topic.id}`}
      className={styles.card}
      style={{ borderLeftColor: tierColors[topic.tier] }}
    >
      {commentCount > 0 && !expanded && (
        <button type="button" className={styles.commentBadge} onClick={onJumpToComments}>
          <span className={styles.commentIcon} aria-hidden="true">💬</span>
          {commentCount}
        </button>
      )}
      <div className={styles.headerRow}>
        <div className={styles.badge}>{topic.number}</div>
        <div className={styles.title}>{topic.title}</div>
        <div className={styles.difficulty}>Difficulty {topic.difficulty}/10</div>
        <button type="button" className={styles.expand} onClick={onToggle}>
          {expanded ? "↑ Collapse" : "↓ Expand"}
        </button>
      </div>
      <p className={styles.summary}>{topic.shortSummary}</p>
      <div className={styles.tags}>
        <span>Novelty: {topic.novelty}</span>
        <span>Risk: {topic.risk}</span>
        <span>Timeline: {topic.timeline}</span>
        <span>{topic.studentFeasible ? "Student-feasible" : "PhD-scale"}</span>
      </div>
      {expanded && (
        <div className={styles.expanded}>
          <div className={styles.columns}>
            <div className={styles.leftCol}>
              <section>
                <h4>Core Research Problem</h4>
                <p>{topic.coreProblem}</p>
              </section>
              <section>
                <h4>Why Sanskrit is Uniquely Valuable</h4>
                <p>{topic.whySanskrit}</p>
              </section>
              <section>
                <h4>Required Background</h4>
                <p>{topic.background}</p>
              </section>
              <section>
                <h4>Suggested Milestones</h4>
                <ol>
                  {topic.milestones.map((milestone) => (
                    <li key={milestone}>{milestone}</li>
                  ))}
                </ol>
              </section>
              <section>
                <h4>Why This Could Become a Strong Paper</h4>
                <p>{topic.whyStrongPaper}</p>
              </section>
            </div>
            <div className={styles.rightCol}>
              <div className={styles.difficultyBar}>
                <div
                  className={styles.difficultyFill}
                  style={{ width: `${topic.difficulty * 10}%` }}
                />
              </div>
              <div className={styles.stats}>
                <div>
                  <span>Timeline</span>
                  <strong>{topic.timeline}</strong>
                </div>
                <div>
                  <span>Risk</span>
                  <strong>{topic.risk}</strong>
                </div>
                <div>
                  <span>Novelty</span>
                  <strong>{topic.novelty}</strong>
                </div>
              </div>
              <section>
                <h4>Datasets</h4>
                <div className={styles.chips}>
                  {topic.datasets.map((dataset) => (
                    <a key={dataset.label} href={dataset.url} target="_blank" rel="noreferrer">
                      {dataset.label}
                    </a>
                  ))}
                </div>
              </section>
              <section>
                <h4>Publication Venues</h4>
                <div className={styles.chips}>
                  {topic.venues.map((venue) => (
                    <a key={venue.label} href={venue.url} target="_blank" rel="noreferrer">
                      {venue.label}
                    </a>
                  ))}
                </div>
              </section>
              <section>
                <h4>Models / Architectures</h4>
                <p>{topic.models}</p>
              </section>
              <section>
                <h4>Evaluation Metrics</h4>
                <ul>
                  {topic.metrics.split(",").map((metric) => (
                    <li key={metric}>{metric.trim()}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h4>Tech Stack</h4>
                <div className={styles.techStack}>
                  {topic.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </section>
              <section>
                <h4>Related Papers</h4>
                <p>{topic.relatedPapers}</p>
              </section>
            </div>
          </div>
          <div id={`comments-${topic.id}`} className={styles.commentsBlock}>
            <CommentsSection topicId={topic.id} onCommentsChange={onCommentsChange} />
          </div>
        </div>
      )}
    </article>
  );
}
