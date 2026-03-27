import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    }

    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    setData(stored);
  }, []);

  const markResolved = (id) => {
    const updated = data.map((item) =>
      item.id === id ? { ...item, status: "Resolved" } : item
    );

    setData(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <p>Total: {data.length}</p>
      <p>Pending: {data.filter(d => d.status === "Pending").length}</p>
      <p>Resolved: {data.filter(d => d.status === "Resolved").length}</p>

      {data.map((item) => (
        <div key={item.id} style={styles.card}>
          <h3>{item.desc}</h3>
          <p>Status: {item.status}</p>

          {item.status === "Pending" && (
            <button onClick={() => markResolved(item.id)}>
              Mark Resolved
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    margin: "10px",
    borderRadius: "10px"
  }
};

export default Dashboard;