export const buildPrompt = (schema, question) => {

  let schemaText = "";

  schema.forEach((table) => {

    schemaText += `Table: ${table.table}\n`;

    table.columns.forEach((column) => {
      schemaText += `- ${column.COLUMN_NAME} (${column.DATA_TYPE})\n`;
    });

    schemaText += "\n";

  });

  return `
You are an expert MySQL SQL generator.

Database Schema:

${schemaText}

Rules:
1. Return ONLY SQL.
2. Do NOT explain.
3. Do NOT use markdown.
4. Use MySQL syntax.
5. Use only the tables provided.

User Question:
${question}

SQL:
`;

};