import axios from 'axios';
import config from '../config';

const api = axios.create({
    baseURL: config.API_URL,
    timeout: 5000 //si pasan 5 segundos sin respuesta salta que no se pudo validar la palabra
});

export default api;