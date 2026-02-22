import type { GiphyResponse } from '../interfaces/giphy.response';
import type { Gif } from '../interfaces/gif.interface';
import { giphyApi } from '../api/giphy.api';

// Async function that fetches GIFs from the API based on a search query
export const getGifByQuery = async (query: string): Promise<Gif[]> => {

    // Make a GET request to the '/search' endpoint
    // Passing query parameters:
    // - q: the search term
    // - limit: maximum number of results (10)
    const response = await giphyApi<GiphyResponse>('/search', {
        params: {
            q: query,
            limit: 10
        }
    })


    // Transform the API response into a simplified Gif[] structure
    // Mapping only the properties needed by the application
    return response.data.data.map((gif) => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height)
    }))

}