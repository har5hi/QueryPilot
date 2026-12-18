import { useNavigate, useLocation } from "react-router-dom";

import {
  FaDatabase,
  FaRobot,
  FaHistory,
  FaSignOutAlt,
  FaHome,
} from "react-icons/fa";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/dashboard",
    },
    {
      name: "My Databases",
      icon: <FaDatabase />,
      path: "/my-databases",
    },
    {
      name: "Ask AI",
      icon: <FaRobot />,
      path: "/ask",
    },
    {
      name: "Query History",
      icon: <FaHistory />,
      path: "/history",
    },
  ];

  return (
    <div
      style={{
        width: "260px",
        minHeight: "calc(100vh - 75px)",
        background: "#111827",
        color: "white",
        padding: "30px 20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h3
          style={{
            marginBottom: "30px",
            color: "#9CA3AF",
            letterSpacing: "1px",
          }}
        >
          NAVIGATION
        </h3>

        {menuItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              style={{
                width: "100%",
                marginBottom: "15px",
                padding: "15px",
                borderRadius: "12px",
                border: "none",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontSize: "16px",
                cursor: "pointer",
                transition: "0.25s",

                background: active
                  ? "linear-gradient(90deg,#2563eb,#3b82f6)"
                  : "transparent",

                color: "white",

                boxShadow: active
                  ? "0 8px 20px rgba(37,99,235,.35)"
                  : "none",
              }}
            >
              <span style={{ fontSize: "18px" }}>
                {item.icon}
              </span>

              {item.name}
            </button>
          );
        })}
      </div>

      <button
        onClick={logout}
        style={{
          width: "100%",
          padding: "15px",
          border: "none",
          borderRadius: "12px",
          background: "#dc2626",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        <FaSignOutAlt />
        Logout
      </button>
    </div>
  );
}