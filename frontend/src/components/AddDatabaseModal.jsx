import { useState } from "react";
import { connectDatabase } from "../services/databaseService";

export default function AddDatabaseModal({ onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    dbType: "mysql",
    host: "localhost",
    port: 3306,
    database: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
  console.log("Save clicked");
  console.log(formData);

  try {
    const token = localStorage.getItem("token");
    console.log("Token:", token);

    const response = await connectDatabase(formData, token);

    console.log("Response:", response);

    alert("Database added successfully!");
    onClose();
  } catch (err) {
    console.log("Error:", err);
    console.log("Response:", err.response);

    alert(err.response?.data?.message || "Could not save database.");
  }
};

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>

        <h2>Add Database</h2>

        <input
          name="name"
          placeholder="Connection Name"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <select
          name="dbType"
          value={formData.dbType}
          onChange={handleChange}
        >
          <option value="mysql">MySQL</option>
        </select>

        <br /><br />

        <input
          name="host"
          placeholder="Host"
          value={formData.host}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="port"
          placeholder="Port"
          value={formData.port}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="database"
          placeholder="Database Name"
          value={formData.database}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <br /><br />

        <button onClick={onClose}>Cancel</button>

        <button
  style={{ marginLeft: 10 }}
  onClick={handleSubmit}
>
  Save
</button>

      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "10px",
  width: "400px",
};