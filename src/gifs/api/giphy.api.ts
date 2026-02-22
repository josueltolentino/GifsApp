

import axios from "axios";

// Create a pre-configured Axios instance for communicating with the Giphy API

export const giphyApi = axios.create({
    baseURL: 'https://api.giphy.com/v1/gifs',
    params: {
        land: 'en',
        api_key: import.meta.env.VITE_GIPHY_API_KEY
    }
})