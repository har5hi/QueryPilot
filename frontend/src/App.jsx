import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyDatabases from "./pages/MyDatabases";
import AskAI from "./pages/AskAI";
import QueryHistory from "./pages/QueryHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/my-databases" element={<MyDatabases />} />
  <Route path="/ask" element={<AskAI />} />
  <Route path="/history" element={<QueryHistory />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;