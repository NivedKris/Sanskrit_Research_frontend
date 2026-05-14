const COMMENTS_PREFIX = "comments_topic_";
const NOTES_KEY = "my_notes";

export function getComments(topicId) {
  const raw = localStorage.getItem(`${COMMENTS_PREFIX}${topicId}`);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

export function saveComments(topicId, comments) {
  localStorage.setItem(`${COMMENTS_PREFIX}${topicId}`, JSON.stringify(comments));
}

export function getCommentCount(topicId) {
  return getComments(topicId).length;
}

export function getNotes() {
  return localStorage.getItem(NOTES_KEY) || "";
}

export function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, notes);
}
