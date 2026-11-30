import { getFirstLetter, getLastLetter, isOnlyLetters } from '../utils/wordRules';

export const notFoundMessage = () => 'La palabra no existe.';

export const serviceErrorMessage = () => 'No se pudo validar la palabra. Intentá de nuevo.'; //saltaría en caso de que se cayera la conexión

// Reglas locales. "chain" es la lista de palabras válidas ya ingresadas, en orden.
export const chainRules = [
    {
        predicate: (word) => !isOnlyLetters(word),
        message: () => 'Ingresá una palabra!',
    },
    {
        predicate: (word, { chain }) => chain.includes(word),
        message: () => 'La palabra ya fue utilizada.',
    },
    {
        // La primera palabra no tiene restricción
        predicate: (word, { chain }) =>
            chain.length > 0 && getFirstLetter(word) !== getLastLetter(chain.at(-1)),
        message: (_word, { chain }) =>
            `La palabra no respeta la regla de encadenamiento: debe empezar con "${getLastLetter(chain.at(-1))}".`,
    },
];

// Devuelve el mensaje de la primera regla que se incumple, o null si la palabra pasa todas
export const validateChain = (word, context) => {
    const brokenRule = chainRules.find((rule) => rule.predicate(word, context));
    return brokenRule ? brokenRule.message(word, context) : null;
};