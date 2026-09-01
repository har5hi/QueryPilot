import prisma from "../prisma.js";
import { createConnection } from "../services/databaseService.js";
import { getDatabaseSchema } from "../services/schemaService.js";
import { executeQuery as executeSQL } from "../services/queryService.js";
import { askGemini } from "../services/aiService.js";
import { buildPrompt } from "../services/promptService.js";
import { isSafeSQL } from "../services/sqlSafetyService.js";
import { findAmbiguousTables } from "../services/clarificationService.js";
import {
    isFollowUp,
    getPreviousQuery
} from "../services/conversationService.js";


// ========================
// Save Database Connection
// ========================

export const connectDatabase = async (req, res) => {
  try {
    const {
      name,
      dbType,
      host,
      port,
      database,
      username,
      password,
    } = req.body;

    if (
      !name ||
      !host ||
      !port ||
      !database ||
      !username ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const connection = await prisma.databaseConnection.create({
      data: {
        name,
        dbType,
        host,
        port: Number(port),
        database,
        username,
        password,
        userId: req.user.id,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Database connection saved successfully",
      connection,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



// ========================
// Test Connection
// ========================

export const testDatabaseConnection = async (req, res) => {
  try {

    const savedConnection =
      await prisma.databaseConnection.findFirst({
        where: {
          userId: req.user.id,
        },
      });

    if (!savedConnection) {
      return res.status(404).json({
        success: false,
        message: "No database connection found",
      });
    }

    const connection =
      await createConnection(savedConnection);

    await connection.query("SELECT 1");

    await connection.end();

    return res.status(200).json({
      success: true,
      message: "Successfully connected!",
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Database connection failed",
    });

  }
};



// ========================
// Get Schema
// ========================

export const getSchema = async (req, res) => {
  try {

    const savedConnection =
      await prisma.databaseConnection.findFirst({
        where: {
          userId: req.user.id,
        },
      });

    if (!savedConnection) {
      return res.status(404).json({
        success: false,
        message: "No database connection found",
      });
    }

    const connection =
      await createConnection(savedConnection);

    const schema =
      await getDatabaseSchema(
        connection,
        savedConnection.database
      );

    await connection.end();

    return res.status(200).json({
      success: true,
      schema,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Could not fetch schema",
    });

  }
};



// ========================
// Execute Manual SQL
// ========================

export const runQuery = async (req, res) => {
  try {

    const { query } = req.body;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Query is required",
      });
    }

    const savedConnection =
      await prisma.databaseConnection.findFirst({
        where: {
          userId: req.user.id,
        },
      });

    if (!savedConnection) {
      return res.status(404).json({
        success: false,
        message: "No database connection found",
      });
    }

    const connection = await createConnection(savedConnection);

    const startTime = Date.now();

    const rows = await executeSQL(connection, query);

    const endTime = Date.now();

    await prisma.queryHistory.create({
      data: {
        question: "Manual SQL",
        generatedSQL: query,
        executionTime: endTime - startTime,
        userId: req.user.id,
      },
    });

    await connection.end();

    return res.status(200).json({
      success: true,
      rows,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Query execution failed",
    });

  }
};



// ========================
// Ask Database
// ========================

export const askDatabase = async (req, res) => {
  try {

    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }

    const startTime = Date.now();

    const savedConnection =
      await prisma.databaseConnection.findFirst({
        where: {
          userId: req.user.id,
        },
      });

    if (!savedConnection) {
      return res.status(404).json({
        success: false,
        message: "No database connection found",
      });
    }

    const connection =
      await createConnection(savedConnection);

    const schema =
      await getDatabaseSchema(
        connection,
        savedConnection.database
      );

    const clarification =
      findAmbiguousTables(schema, question);

    if (clarification.needsClarification) {

      await connection.end();

      return res.status(200).json({
        success: true,
        needsClarification: true,
        message: "Your question is ambiguous.",
        options: clarification.options,
      });

    }

    let previousContext = null;

if (isFollowUp(question)) {
    previousContext = await getPreviousQuery(req.user.id);
}

const prompt = buildPrompt(
    schema,
    question,
    previousContext
);

    const sql =
      await askGemini(prompt);

    if (!isSafeSQL(sql)) {

      await connection.end();

      return res.status(400).json({
        success: false,
        message: "Unsafe SQL generated.",
        sql,
      });

    }

    const rows =
      await executeSQL(connection, sql);

    const endTime = Date.now();

    await prisma.queryHistory.create({
      data: {
        question,
        generatedSQL: sql,
        executionTime: endTime - startTime,
        userId: req.user.id,
      },
    });

    await connection.end();

    return res.status(200).json({
      success: true,
      sql,
      rows,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "AI Error",
    });

  }
};



// ========================
// Query History
// ========================

export const getHistory = async (req, res) => {
  try {

    const history =
      await prisma.queryHistory.findMany({
        where: {
          userId: req.user.id,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    return res.status(200).json({
      success: true,
      history,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Could not fetch history",
    });

  }
};



// ========================
// Saved Databases
// ========================

export const getDatabases = async (req, res) => {
  try {

    const databases =
      await prisma.databaseConnection.findMany({
        where: {
          userId: req.user.id,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    return res.status(200).json({
      success: true,
      databases,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};