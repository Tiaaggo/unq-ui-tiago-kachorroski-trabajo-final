import api from './ApiService.';

const basePath = '/api/validate';

export const validateWord = async (word) => {
    const response = await api.get(basePath, { params: { word } });
    return response.data.exists;
};