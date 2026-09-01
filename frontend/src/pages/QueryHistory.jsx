import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getHistory } from "../services/databaseService";

export default function QueryHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await getHistory(token);
      setHistory(response.data.history);
    } catch (error) {
      console.log(error);
      alert("Could not fetch history.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ flex: 1, padding: "40px" }}>
          <h1>Query History</h1>

          {loading ? (
            <p>Loading...</p>
          ) : history.length === 0 ? (
            <p>No previous queries.</p>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "20px",
                  marginBottom: "20px",
                  background: "#fff",
                }}
              >
                <h3>{item.question}</h3>

                <p>
                  <strong>SQL:</strong>
                </p>

                <pre>{item.generatedSQL}</pre>

                <p>
                  <strong>Execution Time:</strong>{" "}
                  {item.executionTime} ms
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}