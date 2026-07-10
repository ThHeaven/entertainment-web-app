export const ENV = {
    tmdbToken: import.meta.env.VITE_TMDV_ACCES_TOKEN,
};

if(!ENV.tmdbToken){
    console.error('Environment.tmdbToken missing');
}