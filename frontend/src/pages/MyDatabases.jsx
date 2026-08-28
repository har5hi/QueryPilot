import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getDatabases } from "../services/databaseService";

export default function MyDatabases() {
  const [databases, setDatabases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDatabases();
  }, []);

  const fetchDatabases = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await getDatabases(token);

      console.log("API Response:", response.data);

      setDatabases(response.data.databases || []);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch databases");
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
          <h1>My Databases</h1>

          {loading ? (
            <p>Loading...</p>
          ) : databases.length === 0 ? (
            <p>No databases found.</p>
          ) : (
            databases.map((db) => (
              <div
                key={db.id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  padding: "20px",
                  marginBottom: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <h2>{db.name}</h2>

                <p>
                  <strong>Database:</strong> {db.database}
                </p>

                <p>
                  <strong>Host:</strong> {db.host}
                </p>

                <p>
                  <strong>Port:</strong> {db.port}
                </p>

                <p>
                  <strong>Username:</strong> {db.username}
                </p>

                <p>
                  <strong>Type:</strong> {db.dbType}
                </p>

                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(db.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}