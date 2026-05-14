const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

function buildUrl(path) {
  return `${API_BASE_URL}${path}`;
}

export async function fetchComments(topicId) {
  const response = await fetch(buildUrl(`/api/comments/${topicId}`));
  if (!response.ok) {
    throw new Error("Failed to load comments");
  }
  return response.json();
}

export async function fetchCommentCount(topicId) {
  const response = await fetch(buildUrl(`/api/comments/${topicId}/count`));
  if (!response.ok) {
    return 0;
  }
  const data = await response.json();
  return data.count || 0;
}

export async function createComment(topicId, payload, token) {
  const response = await fetch(buildUrl(`/api/comments/${topicId}`), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to create comment");
  }

  return response.json();
}

export async function updateComment(commentId, payload, token) {
  const response = await fetch(buildUrl(`/api/comments/${commentId}`), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to update comment");
  }

  return response.json();
}

export async function deleteComment(commentId, token) {
  const response = await fetch(buildUrl(`/api/comments/${commentId}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!response.ok) {
    throw new Error("Failed to delete comment");
  }

  return response.json();
}
