import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await API.get("/posts");
        let fetchedPosts = res.data;

        if (user) {
          fetchedPosts = fetchedPosts.filter(
            (post) =>
              String(post.author?._id || post.author) === String(user._id || user.id)
          );
        

        } else {
          // Guest: show all posts randomly
          fetchedPosts = fetchedPosts.sort(() => Math.random() - 0.5);
        }

        setPosts(fetchedPosts);
      } catch (err) {
        console.error("Failed to fetch posts:", err.response?.data || err.message);
      }
    };

    fetchPosts();
  }, [user]);

  const deletePost = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await API.delete(`/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(posts.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Failed to delete post:", err.response?.data || err.message);
      alert("Failed to delete post");
    }
  };

  return (
    <div className="posts-container mt-5">
      
     {user && (
       <button className="create-btn" onClick={() => navigate("/posts/new")}>
         Create Post
       </button>
     )}
      {posts.length === 0 && <p>No post yet.</p>}

      <div className="posts-grid">
        {posts.map((post) => (
          <div
            key={post._id}
            className="post-card"
            onClick={() => navigate(`/posts/${post._id}`)}
          >
            <img
              src={
                post.image ||
                "https://upperhand.com/wp-content/uploads/2023/11/Blog-Featured-Image-27.webp"
              }
              alt="Post"
              className="post-img"
            />
            <div className="post-date">
              <span className="post-meta">
                by {post.author?.username || "Unknown"} •{" "}
                {new Date(post.createdAt).toLocaleString()}
              </span>
            </div>
            <h3 className="post-title">{post.title}</h3>
            <p className="post-content">
              {post.content.length > 150
                ? post.content.slice(0, 150) + "..."
                : post.content}
            </p>
            <div className="post-footer">
              {(user?._id === String(post.author?._id) || user?.isAdmin) && (
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    deletePost(post._id);
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Posts;
