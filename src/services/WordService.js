import api from './ApiService';

const basePath = '/api/validate';

export const validateWord = async (word) => {
    const response = await api.get(basePath, { params: { word } });

     if (typeof response.data?.exists !== 'boolean') {
        throw new Error('Respuesta inesperada de la API');
    }

    return response.data.exists;
};