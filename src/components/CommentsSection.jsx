import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { formatTimestamp } from "../utils/date.js";
import {
  createComment,
  deleteComment,
  fetchComments,
  updateComment
} from "../utils/api.js";
import UserAvatar from "./UserAvatar.jsx";
import styles from "./CommentsSection.module.css";

export default function CommentsSection({ topicId, onCommentsChange }) {
  const { user, signIn } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isSignedIn = useMemo(() => Boolean(user), [user]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");
    fetchComments(topicId)
      .then((data) => {
        if (mounted) {
          setComments(data);
        }
      })
      .catch(() => {
        if (mounted) {
          setError("Unable to load comments.");
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [topicId]);

  const handlePost = () => {
    if (!text.trim() || !user) {
      return;
    }

    (async () => {
      try {
        const token = await user.getIdToken();
        const payload = {
          name: user.displayName || user.email,
          photoURL: user.photoURL || "",
          text: text.trim(),
          timestamp: new Date().toISOString()
        };
        const created = await createComment(topicId, payload, token);
        setComments((prev) => [created, ...prev]);
        setText("");
        onCommentsChange();
      } catch (err) {
        setError("Unable to post comment.");
      }
    })();
  };

  const handleDelete = (commentId) => {
    if (!user) {
      return;
    }
    (async () => {
      try {
        const token = await user.getIdToken();
        await deleteComment(commentId, token);
        setComments((prev) => prev.filter((comment) => comment._id !== commentId));
        onCommentsChange();
      } catch (err) {
        setError("Unable to delete comment.");
      }
    })();
  };

  const handleEditStart = (comment) => {
    setEditingId(comment._id);
    setEditingText(comment.text);
  };

  const handleEditSave = () => {
    if (!editingText.trim()) {
      return;
    }
    if (!user) {
      return;
    }

    (async () => {
      try {
        const token = await user.getIdToken();
        const updated = await updateComment(editingId, { text: editingText.trim() }, token);
        setComments((prev) =>
          prev.map((comment) => (comment._id === editingId ? updated : comment))
        );
        setEditingId(null);
        setEditingText("");
        onCommentsChange();
      } catch (err) {
        setError("Unable to update comment.");
      }
    })();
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
            {loading && <p className={styles.empty}>Loading comments...</p>}
            {error && <p className={styles.empty}>{error}</p>}
            {!loading && !error && comments.length === 0 && (
              <p className={styles.empty}>No comments yet. Start the discussion.</p>
            )}
            {comments.map((comment) => (
              <div key={comment._id || comment.timestamp} className={styles.commentCard}>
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
                        <button type="button" onClick={() => handleDelete(comment._id)}>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                  {editingId === comment._id ? (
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
