import { useState } from "react";

function Report() {
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = () => {
    if (!desc || !image) {
      alert("Fill all fields");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    const newData = {
      id: Date.now(),
      desc,
      image: URL.createObjectURL(image),
      email: user.email
    };

    const old = JSON.parse(localStorage.getItem("complaints")) || [];
    localStorage.setItem("complaints", JSON.stringify([...old, newData]));

    alert("Submitted!");
    setDesc("");
    setImage(null);
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <h2>Report Garbage</h2>

          <input type="file" onChange={(e) => setImage(e.target.files[0])} />

          <input
            placeholder="Enter description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <button onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1497211419994-14ae40a3c7a3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },

  overlay: {
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    width: "320px",
    padding: "25px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    textAlign: "center"
  }
};

export default Report;