import { useEffect, useState } from "react";

function Complaints() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    const user = JSON.parse(localStorage.getItem("user"));

    const userData = stored.filter((item) => item.email === user.email);
    setData(userData);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.content}>
          <h2 style={{ color: "white" }}>My Complaints</h2> <br></br>

          {data.length === 0 && (
            <p style={{ color: "white" }}>No complaints submitted yet</p>
          )}

          <div style={styles.grid}>
            {data.map((item) => (
              <div key={item.id} style={styles.card}>
                <img src={item.image} style={styles.img} alt="complaint" />
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1497211419994-14ae40a3c7a3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },

  overlay: {
    minHeight: "100vh",
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: "20px"
  },

  content: {
    textAlign: "center"
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px"
  },

  card: {
    width: "250px",
    background: "white",
    borderRadius: "10px",
    padding: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
  },

  img: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px"
  }
};

export default Complaints;