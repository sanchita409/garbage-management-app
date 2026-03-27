import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.content}>
          <h1 style={styles.title}>♻️ CleanCity Initiative</h1>

          <p style={styles.description}>
            Our platform helps citizens report garbage issues quickly and efficiently.
            By submitting complaints, you contribute to a cleaner and healthier environment.
          </p>

          <p style={styles.subText}>
            📍 Report waste problems in your area  
            📸 Upload images for faster action  
            📊 Track and view submitted complaints  
          </p>

          <div style={styles.buttonGroup}>
            <Link to="/report">
              <button style={styles.primaryBtn}>🚀 Report Issue</button>
            </Link>

            <Link to="/complaints">
              <button style={styles.secondaryBtn}>📋 View Complaints</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1313&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },

  overlay: {
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.6)", // dark overlay
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  content: {
    textAlign: "center",
    color: "white",
    maxWidth: "600px",
    padding: "20px"
  },

  title: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#22c55e"
  },

  description: {
    fontSize: "18px",
    marginBottom: "15px",
    lineHeight: "1.5"
  },

  subText: {
    fontSize: "16px",
    marginBottom: "25px",
    lineHeight: "1.6"
  },

  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "15px"
  },

  primaryBtn: {
    background: "#16a34a",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px"
  },

  secondaryBtn: {
    background: "#2563eb",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px"
  }
};

export default Home;