import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await API.get("/posts");
        let filteredPosts = res.data;

        if (user) {
          filteredPosts = filteredPosts.filter(
            (post) => String(post.author._id) === String(user.id)
          );
        } else {
          filteredPosts = filteredPosts.sort(() => Math.random() - 0.5);
        }

        setPosts(filteredPosts);
      } catch (err) {
        console.error("Error fetching posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [user]);

  if (loading) return <p>Loading posts...</p>;

  return (
    <div className="all-posts-container">
      {posts.length > 0 ? (
        posts.map((post) => (
          <img
            key={post._id}
            src={
              post.image ||
              "https://upperhand.com/wp-content/uploads/2023/11/Blog-Featured-Image-27.webp"
            }
            alt={post.title}
            className="post-image"
            style={{
              height: `${Math.floor(Math.random() * 45 + 300)}px`, // random height
            }}
          />
        ))
      ) : (
        <p>No posts yet.</p>
      )}
    </div>
  );
};

export default Home;
