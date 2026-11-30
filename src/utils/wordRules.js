// // con esto me aseguro que solo se puedan agregar letras
const ONLY_LETTERS = /^[a-záéíóúüñ]+$/;

// pasa la palabra a minúsculas, sin espacios
export const normalizeWord = (word) => word.trim().toLowerCase().normalize('NFC');

export const isOnlyLetters = (word) => ONLY_LETTERS.test(word);

// Quita la tilde de una letra para que en la siguiente palabra no tenga que empezar con tilde también
const getBaseLetter = (letter) =>
    letter === 'ñ' ? letter : letter.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const getFirstLetter = (word) => getBaseLetter(word.charAt(0));

export const getLastLetter = (word) => getBaseLetter(word.charAt(word.length - 1));

// Cada letra vale 1 punto
export const getPoints = (word) => word.length;