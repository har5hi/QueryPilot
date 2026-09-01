import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        width: "220px",
        background: "#374151",
        color: "white",
        minHeight: "calc(100vh - 70px)",
        padding: "20px",
      }}
    >
      <h3>Menu</h3>

      <br />

      <button onClick={() => navigate("/dashboard")}>
        Dashboard
      </button>

      <br /><br />

      <button onClick={() => navigate("/my-databases")}>
        My Databases
      </button>

      <br /><br />

      <button onClick={() => navigate("/ask")}>
        Ask AI
      </button>

      <br /><br />

      <button onClick={() => navigate("/history")}>
        Query History
      </button>

      <br /><br />

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}