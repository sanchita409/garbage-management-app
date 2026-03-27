import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div style={styles.nav}>
      <h2>♻️ CleanCity</h2>

      {user && (
        <div style={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/report">Report</Link>
          <Link to="/complaints">Complaints</Link>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#16a34a",
    color: "white"
  },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  }
};

export default Navbar;