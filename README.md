# QueryPilot 🚀

> AI-Powered Conversational SQL Analytics Platform

## 📖 Overview

QueryPilot is an AI-powered Business Intelligence platform that enables users to query relational databases using natural language. Instead of requiring SQL knowledge, users can ask questions in plain English, and the system intelligently generates safe SQL queries, resolves ambiguities through a clarification engine, executes the query, and presents the results as tables and visualizations.

---

## 🎯 Problem Statement

Modern organizations store vast amounts of structured data in relational databases, but accessing this information often requires SQL expertise. Existing text-to-SQL systems frequently generate incorrect queries because they assume user intent without resolving ambiguity.

For example:

> "Show me sales."

This request could refer to:
- Monthly sales
- Product-wise sales
- Region-wise sales
- Sales for a specific year

QueryPilot addresses this challenge by introducing a Clarification Engine that asks intelligent follow-up questions before generating SQL, ensuring more accurate and reliable results.

---

## 🎯 Aim

To build an AI-powered conversational analytics platform that allows non-technical users to interact with relational databases using natural language while ensuring correctness, security, and explainability through intelligent clarification and SQL validation.

---

## ✨ MVP Features

- User Authentication
- Dataset Upload (CSV)
- Automatic Schema Detection
- Natural Language to SQL
- Clarification Engine
- SQL Validation
- Secure Query Execution
- Query History
- Interactive Data Visualizations
- Responsive Dashboard

---

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- React Router

### Backend
- Node.js
- Express.js
- Prisma ORM

### Database
- PostgreSQL

### AI Service
- Python
- FastAPI
- LLM API (Gemini/OpenAI)

### Deployment
- Vercel
- Render
- Neon PostgreSQL

---

## 📂 Project Structure

```
QueryPilot/

├── frontend/
├── backend/
├── ai-service/
├── docs/

├── README.md
├── LICENSE
└── .gitignore
```

---

## 🗺️ Development Roadmap

- [x] Project Planning
- [x] Repository Setup
- [x] Initial Architecture
- [ ] Authentication
- [ ] Dataset Upload
- [ ] Schema Extraction
- [ ] Query Engine
- [ ] Clarification Engine
- [ ] SQL Validation
- [ ] Data Visualization
- [ ] Testing
- [ ] Deployment

---

## 📌 Current Status

🚧 Under active development.

This repository documents the complete development process, architecture, and implementation of QueryPilot from planning to deployment.

---

## 👩‍💻 Author

Built with ❤️ by Harshita.
