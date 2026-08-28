const blockedKeywords = [
  "DROP",
  "DELETE",
  "UPDATE",
  "INSERT",
  "ALTER",
  "TRUNCATE",
  "CREATE"
];

export const isSafeSQL = (sql) => {
  const upperSQL = sql.toUpperCase();

  for (const keyword of blockedKeywords) {
    if (upperSQL.includes(keyword)) {
      return false;
    }
  }

  return true;
};