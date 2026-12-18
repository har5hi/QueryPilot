import { FaRobot, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
<nav
  style={{
    height: "75px",
    background: "linear-gradient(90deg, #ec4899, #8b5cf6)",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 35px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  }}
>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
          }}
        >
          <FaRobot />
        </div>

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: "24px",
              fontWeight: "700",
            }}
          >
            QueryPilot
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: "13px",
              opacity: 0.9,
            }}
          >
            AI-Powered SQL Assistant
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          background: "rgba(255,255,255,0.15)",
          padding: "10px 18px",
          borderRadius: "30px",
        }}
      >
        <FaUserCircle size={28} />

        <div>
          <div
            style={{
              fontSize: "13px",
              opacity: 0.9,
            }}
          >
            Welcome
          </div>

          <div
            style={{
              fontWeight: "600",
            }}
          >
            Harshita 👋
          </div>
        </div>
      </div>
    </nav>
  );
}