import { useState } from "react";
import axios from "axios";


const CommentForm = ({ postId, onSuccess }) => {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        `http://localhost:5000/comments/${postId}`,
        { content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setContent("");
      onSuccess();
    } catch (err) {
      console.error("Failed to post comment:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="input-group">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a comment..."
          className="form-control comment-textarea"
          rows="1"
          required
        />
        <button type="submit" className="btn btn-primary">
          Post Comment
        </button>
      </div>
    </form>

  );
};

export default CommentForm;
