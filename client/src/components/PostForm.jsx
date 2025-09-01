import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const PostForm = ({ post }) => {
  const [title, setTitle] = useState(post ? post.title : "");
  const [content, setContent] = useState(post ? post.content : "");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      if (post) {
        await axios.put(
          `http://localhost:5000/posts/${post._id}`,
          { title, content },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          "http://localhost:5000/posts",
          { title, content },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      navigate("/posts");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="postform-container">
      <h2 className="mb-4 text-center">
        {post ? "Edit Post" : "Create New Post"}
      </h2>
      <form onSubmit={handleSubmit} className="postform shadow p-4 rounded bg-white">
        {/* Title */}
        <div className="mb-3">
          <label htmlFor="title" className="form-label fw-bold">
            Title
          </label>
          <input
            id="title"
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            required
          />
        </div>

        {/* Content */}
        <div className="mb-3">
          <label htmlFor="content" className="form-label fw-bold">
            Content
          </label>
          <textarea
            id="content"
            className="form-control"
            rows="6"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post..."
            required
          ></textarea>
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary w-100">
          {post ? "Update Post" : "Create Post"}
        </button>
      </form>
    </div>
  );
};

export default PostForm;
