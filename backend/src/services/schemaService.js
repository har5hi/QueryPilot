export const getDatabaseSchema = async (connection, databaseName) => {
  const [tables] = await connection.query(
    `
    SELECT TABLE_NAME
    FROM information_schema.TABLES
    WHERE TABLE_SCHEMA = ?
    `,
    [databaseName]
  );

  const schema = [];

  for (const table of tables) {
    const [columns] = await connection.query(
      `
      SELECT COLUMN_NAME, DATA_TYPE
      FROM information_schema.COLUMNS
      WHERE TABLE_SCHEMA = ?
      AND TABLE_NAME = ?
      `,
      [databaseName, table.TABLE_NAME]
    );

    schema.push({
      table: table.TABLE_NAME,
      columns,
    });
  }

  return schema;
};