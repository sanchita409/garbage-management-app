import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Report from "./pages/Report";
import Complaints from "./pages/Complaints";

function App() {
  const isLoggedIn = localStorage.getItem("user");

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={isLoggedIn ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/report" element={isLoggedIn ? <Report /> : <Navigate to="/login" />} />
        <Route path="/complaints" element={isLoggedIn ? <Complaints /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;