

import { useRef, useState } from 'react'
import { getGifByQuery } from '../actions/get-gifs-by-query.actions';
import type { Gif } from '../interfaces/gif.interface';

//const gifsCache: Record<string, Gif[]> = {};

// Custom hook to manage GIF search logic, state, and caching
export const useGifs = (initialValueGif: [] = [], initialValuePt: [] = []) => {

    // State to store the current list of GIFs
    const [gifs, setGifs] = useState<Gif[]>(initialValueGif);
    // State to store the list of previous search terms
    const [previousTerms, setPreviousTerms] = useState<string[]>(initialValuePt);

    // useRef to store a cache object
    // The cache maps a search term (string) to an array of Gif objects
    // This avoids unnecessary API calls for repeated searches
    const gifsCache = useRef<Record<string, Gif[]>>({});

    // Function triggered when a previous search term is clicked
    const handleTermClicked = async (term: string) => {

        // If the term exists in cache, use cached data
        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        }
        // Otherwise, fetch GIFs from the API
        const gifs = await getGifByQuery(term);
        setGifs(gifs);
    }

    // Function triggered when a new search is performed
    const handleSearch = async (query: string = '') => {

        // Normalize the query:
        // - remove extra spaces
        // - convert to lowercase
        query = query.trim().toLowerCase()

        if (query.length === 0) return;

        if (previousTerms.includes(query)) return;

        // Update previous search terms:
        // - Add the new query at the beginning
        // - Keep only the last 8 previous searches
        setPreviousTerms([query, ...previousTerms.splice(0, 8)])

        const gifs = await getGifByQuery(query);

        setGifs(gifs);

        gifsCache.current[query] = gifs;

    }

    // Return state values and handler functions
    return {
        //Values
        gifs,
        previousTerms,
        //Methods
        handleSearch,
        handleTermClicked
    }
}
