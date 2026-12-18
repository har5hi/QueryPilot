import { useState } from "react";
import { saveAs } from "file-saver";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import LoadingSpinner from "../components/LoadingSpinner";

import { askDatabase } from "../services/databaseService";

import "./AskAI.css";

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

      // Clarification
      if (response.data.needsClarification) {
        const choice = window.prompt(
          `${response.data.message}\n\n${response.data.options.join(
            "\n"
          )}\n\nType your choice exactly as shown:`
        );

        if (!choice) {
          setLoading(false);
          return;
        }

        const secondResponse = await askDatabase(
          `${question} (${choice})`,
          token
        );

        setSql(secondResponse.data.sql);
        setRows(secondResponse.data.rows);
      } else {
        setSql(response.data.sql);
        setRows(response.data.rows);
      }

      // Save history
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

  const copySQL = async () => {
    if (!sql) return;

    await navigator.clipboard.writeText(sql);

    alert("SQL copied!");
  };

  const exportCSV = () => {
    if (rows.length === 0) return;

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

    const blob = new Blob([csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });

    saveAs(blob, "query-results.csv");
  };

  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              marginBottom: "10px",
            }}
          >
            🤖 Ask your Database
          </h1>

          <p
            style={{
              color: "#64748b",
              marginBottom: "30px",
            }}
          >
            Ask questions in plain English and let AI generate SQL instantly.
          </p>

          <textarea
            rows="5"
            cols="80"
            value={question}
            placeholder="Example: Show all employees earning more than 50000"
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
                  padding: "18px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  overflowX: "auto",
                }}
              >
                {sql}
              </pre>
            </>
          )}

          {rows.length > 0 && (
            <>
              <button
                onClick={exportCSV}
                style={{
                  marginBottom: "20px",
                }}
              >
                ⬇ Download CSV
              </button>

              <h2>
                Results ({rows.length} rows)
              </h2>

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
                      {Object.values(row).map(
                        (value, colIndex) => (
                          <td key={colIndex}>
                            {value === null
                              ? "NULL"
                              : String(value)}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {!loading &&
            sql &&
            rows.length === 0 && (
              <p>No records found.</p>
            )}
        </div>
      </div>
    </>
  );
}