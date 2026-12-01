// es el largo de mi leaderboard
export const MAX_ENTRIES = 10;

// largo máximo del nombre del jugador
export const MAX_NAME_LENGTH = 15;

// Agrega el nuevo puntaje, ordena de mayor a menor y se queda solo con los mejores.
// Si hay empate queda arriba el puntaje que se guardó primero 
export const addEntry = (entries, newEntry) =>
    [...entries, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_ENTRIES);