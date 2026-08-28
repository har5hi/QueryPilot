import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AddDatabaseModal from "../components/AddDatabaseModal";

export default function Dashboard() {

  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "40px", flex: 1 }}>

          <h1>Welcome to QueryPilot 🚀</h1>

          <p>Convert English to SQL in seconds.</p>

          <br />

          <button onClick={() => setShowModal(true)}>
            + Add Database
          </button>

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