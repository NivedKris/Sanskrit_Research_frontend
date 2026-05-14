import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { formatTimestamp } from "../utils/date.js";
import { getComments, saveComments } from "../utils/storage.js";
import UserAvatar from "./UserAvatar.jsx";
import styles from "./CommentsSection.module.css";

export default function CommentsSection({ topicId, onCommentsChange }) {
  const { user, signIn } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const isSignedIn = useMemo(() => Boolean(user), [user]);

  useEffect(() => {
    setComments(getComments(topicId));
  }, [topicId]);

  const persist = (nextComments) => {
    saveComments(topicId, nextComments);
    setComments(nextComments);
    onCommentsChange();
  };

  const handlePost = () => {
    if (!text.trim() || !user) {
      return;
    }

    const next = [
      {
        uid: user.uid,
        name: user.displayName || user.email,
        photoURL: user.photoURL,
        text: text.trim(),
        timestamp: new Date().toISOString()
      },
      ...comments
    ];

    persist(next);
    setText("");
  };

  const handleDelete = (timestamp) => {
    const next = comments.filter((comment) => comment.timestamp !== timestamp);
    persist(next);
  };

  const handleEditStart = (comment) => {
    setEditingId(comment.timestamp);
    setEditingText(comment.text);
  };

  const handleEditSave = () => {
    if (!editingText.trim()) {
      return;
    }

    const next = comments.map((comment) =>
      comment.timestamp === editingId
        ? { ...comment, text: editingText.trim() }
        : comment
    );

    persist(next);
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className={styles.section}>
      <h3>Faculty Comments</h3>
      {!isSignedIn ? (
        <div className={styles.signInPrompt}>
          <p>Sign in to leave a comment or view faculty suggestions.</p>
          <button type="button" onClick={signIn}>
            Sign in
          </button>
        </div>
      ) : (
        <>
          <div className={styles.commentList}>
            {comments.length === 0 && (
              <p className={styles.empty}>No comments yet. Start the discussion.</p>
            )}
            {comments.map((comment) => (
              <div key={comment.timestamp} className={styles.commentCard}>
                <UserAvatar
                  name={comment.name || "Scholar"}
                  photoURL={comment.photoURL}
                  size={36}
                />
                <div className={styles.commentBody}>
                  <div className={styles.meta}>
                    <strong>{comment.name}</strong>
                    <span>{formatTimestamp(comment.timestamp)}</span>
                    {user.uid === comment.uid && (
                      <div className={styles.actions}>
                        <button type="button" onClick={() => handleEditStart(comment)}>
                          Edit
                        </button>
                        <button type="button" onClick={() => handleDelete(comment.timestamp)}>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                  {editingId === comment.timestamp ? (
                    <div className={styles.editBox}>
                      <textarea
                        value={editingText}
                        onChange={(event) => setEditingText(event.target.value)}
                      />
                      <button type="button" onClick={handleEditSave}>
                        Save
                      </button>
                    </div>
                  ) : (
                    <p>{comment.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className={styles.editor}>
            <textarea
              value={text}
              placeholder="Add your suggestion or feedback on this topic..."
              onChange={(event) => setText(event.target.value)}
            />
            <button type="button" onClick={handlePost}>
              Post Comment
            </button>
          </div>
        </>
      )}
    </div>
  );
}
