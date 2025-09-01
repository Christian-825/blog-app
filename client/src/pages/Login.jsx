import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/users/login", form);
      login(res.data);
      navigate("/posts");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/78793/automotive-defect-broken-car-wreck-78793.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Dark overlay for contrast */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.3)",
          zIndex: 1,
        }}
      />

      {/* Login form */}
      <div
        className="card shadow-sm p-5"
        style={{
          maxWidth: "450px",
          width: "100%",
          zIndex: 2,
          backgroundColor: "rgba(255,255,255,0.85)", // light background
          color: "#000",
          minHeight: "500px",
        }}
      >
        <h2 className="text-center mb-5">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="email"
              name="email"
              className="form-control border border-dark"
              placeholder="Email"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              name="password"
              className="form-control border border-dark"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-outline-dark w-100"
          >
            Login
          </button>
        </form>
        <p className="text-center mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="text-decoration-none text-dark">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
