let IS_PROD = true;

const server = IS_PROD ?

    "https://connecthubbackend-55l8.onrender.com":
    
    "http://localhost:8080",
    


export default server;