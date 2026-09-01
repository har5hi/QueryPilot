export const buildPrompt = (
  schema,
  question,
  previousContext = null
) => {

  let schemaText = "";

  schema.forEach((table) => {

    schemaText += `Table: ${table.table}\n`;

    table.columns.forEach((column) => {
      schemaText += `- ${column.COLUMN_NAME} (${column.DATA_TYPE})\n`;
    });

    schemaText += "\n";

  });

  let prompt = `
You are an expert MySQL SQL generator.

Database Schema:

${schemaText}

Rules:
1. Return ONLY SQL.
2. Do NOT explain anything.
3. Do NOT use markdown.
4. Do NOT wrap SQL inside \`\`\`.
5. Use MySQL syntax.
6. Use ONLY the tables and columns provided in the schema.
7. Never invent table names or column names.
`;

  if (previousContext) {

    prompt += `
Previous Conversation:

Previous User Question:
${previousContext.question}

Previous Generated SQL:
${previousContext.generatedSQL}

The current question may be a follow-up to the previous one.

If it is a follow-up:
- Modify the previous SQL instead of starting from scratch.
- Preserve existing filters unless the user explicitly changes or removes them.
- Add new filters, sorting, limits, or conditions requested by the user.
- Keep the SQL valid and optimized.

`;
  }

  prompt += `
Current User Question:
${question}

Return ONLY the SQL query.

SQL:
`;

  return prompt;
};