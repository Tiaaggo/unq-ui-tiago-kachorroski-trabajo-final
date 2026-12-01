const config = {
    API_URL: import.meta.env.VITE_API_URL,
};

if (!config.API_URL) {
    console.error('Falta VITE_API_URL. Creá un archivo .env copiando .env.example (ver README).');
}

export default config;