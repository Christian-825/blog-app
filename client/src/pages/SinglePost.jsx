import { useEffect, useState, useContext, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import CommentForm from "../components/CommentForm";

const SinglePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedPost, setEditedPost] = useState({ title: "", content: "", image: "" });
  const { user } = useContext(AuthContext);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const fetchComments = async () => {
    try {
      const commentsRes = await API.get(`/comments/post/${id}`);
      setComments(commentsRes.data);
    } catch (err) {
      console.error("Failed to fetch comments:", err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postRes = await API.get(`/posts/${id}`);
        setPost(postRes.data);
        setEditedPost({
          title: postRes.data.title,
          content: postRes.data.content,
          image: postRes.data.image || "",
        });
        await fetchComments();
      } catch (err) {
        console.error("Failed to fetch post:", err);
      }
    };
    fetchData();
  }, [id]);

  const deleteComment = async (cid) => {
    const token = localStorage.getItem("token");
    try {
      await API.delete(`/comments/${cid}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(comments.filter((c) => c._id !== cid));
    } catch (err) {
      console.error("Failed to delete comment:", err);
    }
  };

  const deletePost = async () => {
    const token = localStorage.getItem("token");
    try {
      await API.delete(`/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/posts");
    } catch (err) {
      console.error("Failed to delete post:", err);
    }
  };

  const savePost = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await API.put(
        `/posts/${id}`,
        { ...editedPost },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPost(res.data);
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update post:", err);
    }
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div className="container my-5">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        &larr; Back
      </button>

      <div className="card p-4 w-100 single-post-card shadow-sm">
        {isEditing && (
          <input
            className="form-control mb-3"
            placeholder="Image URL"
            value={editedPost.image}
            onChange={(e) => setEditedPost({ ...editedPost, image: e.target.value })}
          />
        )}

        <img
          src={editedPost.image || post.image || "https://upperhand.com/wp-content/uploads/2023/11/Blog-Featured-Image-27.webp"}
          alt="Post"
          className="img-fluid mb-3 single-post-img"
        />

        <div className="d-flex justify-content-between align-items-center">
          {isEditing ? (
            <input
              className="form-control form-control-lg mb-2"
              value={editedPost.title}
              onChange={(e) => setEditedPost({ ...editedPost, title: e.target.value })}
            />
          ) : (
            <h2 className="mb-0">{post.title}</h2>
          )}

          {post.author && user && user.id === post.author._id && (
            <div ref={dropdownRef} className="position-relative d-inline-block">
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="btn btn-light border-0 p-0 fs-4"
              >
                &#8942;
              </button>

              {dropdownOpen && (
                <div
                  className="dropdown-menu show"
                  style={{ right: "100%", top: "0", marginRight: "8px" }}
                >
                  {!isEditing && (
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setDropdownOpen(false);
                      }}
                      className="dropdown-item"
                    >
                      Edit Post
                    </button>
                  )}
                  {(post.author && user && (user.id === post.author._id || user.isAdmin)) && (
                    <button
                      className="dropdown-item text-danger"
                      onClick={() => {
                        deletePost();
                        setDropdownOpen(false);
                      }}
                    >
                      Delete Post
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {isEditing ? (
          <>
            <textarea
              className="form-control mt-2"
              rows="6"
              value={editedPost.content}
              onChange={(e) => setEditedPost({ ...editedPost, content: e.target.value })}
            />
            <div className="mt-2">
              <button className="btn btn-success me-2" onClick={savePost}>
                Save
              </button>
              <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <p className="lead mt-3">{post.content}</p>
        )}

        <span className="text-muted">by {post.author?.username || "Unknown"}</span>
      </div>

      <h3 className="mt-5">Comments</h3>
      <div className="list-group">
        {comments.map((c) => (
          <div key={c._id} className="list-group-item d-flex justify-content-between align-items-start">
            <div>
              <p className="mb-1">{c.text || c.content}</p>
              <small className="text-muted">by {c.author?.username || "Unknown"}</small>
            </div>
            {(user?._id === String(c.author?._id) || user?.isAdmin) && (
              <button onClick={() => deleteComment(c._id)} className="btn btn-sm btn-danger">
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {user && (
        <div className="mt-4">
          <CommentForm postId={id} onSuccess={fetchComments} />
        </div>
      )}
    </div>
  );
};

export default SinglePost;
