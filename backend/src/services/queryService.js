export const executeQuery = async (connection, sql) => {
  const [rows] = await connection.query(sql);
  return rows;
};

//This service has a single responsibility:
//Accept a MySQL connection.
//Execute a SQL query.
//Return the results.
//Keeping this logic in a service (instead of directly in the controller) follows the clean architecture pattern you've already started using.