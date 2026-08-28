export const findAmbiguousTables = (schema, question) => {

    const words = question
        .toLowerCase()
        .split(/\s+/);

    const matchedTables = [];

    schema.forEach(table => {

        const tableName = table.table.toLowerCase();

        words.forEach(word => {

            if (
                tableName.includes(word) ||
                word.includes(tableName)
            ) {
                matchedTables.push(table.table);
            }

        });

    });

    return {

        needsClarification:
            matchedTables.length > 1,

        options: matchedTables,

    };

};