import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {

connectDatabase,
testDatabaseConnection,
getSchema,
runQuery,
askDatabase,
getHistory,
getDatabases,

} from "../controllers/databaseController.js";

const router = express.Router();

// Save database connection
router.post("/connect", authMiddleware, connectDatabase);

router.get("/", authMiddleware, getDatabases);

// Test database connection
router.get("/test", authMiddleware, testDatabaseConnection);

// Read schema
router.get("/schema", authMiddleware, getSchema);

// Execute SQL query
router.post("/query", authMiddleware, runQuery);

// Ask AI (coming next)
router.post("/ask", authMiddleware, askDatabase);

router.get("/history", authMiddleware, getHistory);

export default router;