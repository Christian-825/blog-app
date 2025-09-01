import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Posts from "./pages/Posts";
import SinglePost from "./pages/SinglePost";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./context/AuthContext";
import PostForm from "./components/PostForm";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<SinglePost />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/posts/new" element={<PostForm />} />

        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
