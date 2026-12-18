import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaDatabase,
  FaRobot,
  FaHistory,
  FaPlus,
  FaArrowRight,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AddDatabaseModal from "../components/AddDatabaseModal";

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  const cards = [
  {
    title: "My Databases",
    icon: <FaDatabase size={28} />,
    color: "linear-gradient(135deg,#ec4899,#db2777)",
    action: () => navigate("/my-databases"),
  },
  {
    title: "Ask AI",
    icon: <FaRobot size={28} />,
    color: "linear-gradient(135deg,#a855f7,#7c3aed)",
    action: () => navigate("/ask"),
  },
  {
    title: "Query History",
    icon: <FaHistory size={28} />,
    color: "linear-gradient(135deg,#f472b6,#ec4899)",
    action: () => navigate("/history"),
  },
];

  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: "45px",
          }}
        >
          <h1 className="page-title">
            Welcome back, Harshita 👋
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "18px",
              marginBottom: "35px",
            }}
          >
            Manage your databases and query them using AI in plain English.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(260px,1fr))",
              gap: "25px",
            }}
          >
            {cards.map((card) => (
              <div
                key={card.title}
                onClick={card.action}
                style={{
                  cursor: "pointer",
                  background: card.color,
                  color: "white",
                  borderRadius: "18px",
                  padding: "28px",
                  transition: "0.25s",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,.15)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {card.icon}

                  <FaArrowRight />
                </div>

                <h2
                  style={{
                    marginTop: "35px",
                    fontWeight: "600",
                  }}
                >
                  {card.title}
                </h2>
              </div>
            ))}
          </div>

          <div
            className="card"
            style={{
              marginTop: "40px",
            }}
          >
            <h2
              style={{
                marginBottom: "10px",
              }}
            >
              Quick Actions
            </h2>

            <p
              style={{
                color: "#64748b",
                marginBottom: "25px",
              }}
            >
              Connect a new database or start querying instantly.
            </p>

            <div
              style={{
                display: "flex",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <button
                className="primary-btn"
                onClick={() => setShowModal(true)}
              >
                <FaPlus
                  style={{
                    marginRight: "8px",
                  }}
                />
                Add Database
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate("/ask")}
              >
                <FaRobot
                  style={{
                    marginRight: "8px",
                  }}
                />
                Ask AI
              </button>
            </div>
          </div>

          {showModal && (
            <AddDatabaseModal
              onClose={() => setShowModal(false)}
            />
          )}
        </div>
      </div>
    </>
  );
}