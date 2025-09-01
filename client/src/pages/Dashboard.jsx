import { useEffect, useState } from "react";
import API from "../api/axios";

const Dashboard = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/users").then((res) => setUsers(res.data));
  }, []);

  const deleteUser = async (id) => {
    await API.delete(`/users/${id}`);
    setUsers(users.filter((u) => u._id !== id));
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.username} - {u.email}
            <button onClick={() => deleteUser(u._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
