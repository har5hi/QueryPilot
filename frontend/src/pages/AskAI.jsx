import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { askDatabase } from "../services/databaseService";
import "./AskAI.css";
import LoadingSpinner from "../components/LoadingSpinner";
import { saveAs } from "file-saver";

export default function AskAI() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [sql, setSql] = useState("");
  const [rows, setRows] = useState([]);

  const handleAsk = async () => {
    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await askDatabase(question, token);

      if (response.data.needsClarification) {

  const choice = window.prompt(
    `${response.data.message}\n\n${response.data.options.join("\n")}\n\nType your choice exactly as shown:`
  );

  if (!choice) {
    setLoading(false);
    return;
  }

  const newQuestion = `${question} (${choice})`;

  const secondResponse = await askDatabase(newQuestion, token);

  setSql(secondResponse.data.sql);
  setRows(secondResponse.data.rows);

  return;
}

      setSql(response.data.sql);
      setRows(response.data.rows);

      // Save Query History
      const history =
        JSON.parse(localStorage.getItem("queryHistory")) || [];

      history.unshift({
        question,
        sql: response.data.sql,
        rows: response.data.rows,
        time: new Date().toLocaleString(),
      });

      localStorage.setItem(
        "queryHistory",
        JSON.stringify(history)
      );
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "AI Request Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const exportCSV = () => {
  if (rows.length === 0) {
    alert("No data to export.");
    return;
  }

  const headers = Object.keys(rows[0]);

  const csvRows = [
    headers.join(","),

    ...rows.map((row) =>
      headers
        .map((header) => {
          const value = row[header] ?? "";
          return `"${String(value).replace(/"/g, '""')}"`;
        })
        .join(",")
    ),
  ];

  const csvContent = csvRows.join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  saveAs(blob, "query-results.csv");
};

  // Copy SQL
  const copySQL = async () => {
    if (!sql) return;

    try {
      await navigator.clipboard.writeText(sql);
      alert("✅ SQL copied to clipboard!");
    } catch (error) {
      console.error(error);
      alert("Failed to copy SQL.");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ flex: 1, padding: "40px" }}>
          <h1>Ask your Database</h1>

          <textarea
            rows="5"
            cols="80"
            placeholder="Example: Show all employees earning more than 50000"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <br />
          <br />

         <button
  onClick={handleAsk}
  disabled={loading}
>
  Ask AI
</button>
{loading && <LoadingSpinner />}

          <br />
          <br />

          {sql && (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "20px",
                }}
              >
                <h2>Generated SQL</h2>

                <button onClick={copySQL}>
                  📋 Copy SQL
                </button>
              </div>

              <pre
                style={{
                  background: "#f8fafc",
                  padding: "15px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                }}
              >
                {sql}
              </pre>
            </>
          )}

          {rows.length > 0 && (
  <button
    onClick={exportCSV}
    style={{
      marginBottom: "20px",
      padding: "10px 18px",
      cursor: "pointer",
    }}
  >
    Download CSV
  </button>
)}

          {rows.length > 0 && (
            <>
              <h2>Results ({rows.length} rows)</h2>

              <table className="result-table">
                <thead>
                  <tr>
                    {Object.keys(rows[0]).map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {Object.values(row).map((value, colIndex) => (
                        <td key={colIndex}>
                          {value === null ? "NULL" : String(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {!loading && sql && rows.length === 0 && (
            <p>No records found.</p>
          )}
        </div>
      </div>
    </>
  );
}