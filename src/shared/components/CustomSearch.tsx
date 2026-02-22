import { useEffect, useState } from "react";

// Define the Props interface
// - placeholder: text displayed inside the input
// - onQuery: function triggered when a search is performed
interface Props {
    placeholder: string;

    onQuery: (query: string) => void;
}

export const CustomSearch = ({ placeholder = 'Buscar', onQuery }: Props) => {

    const [query, setQuery] = useState('');

    // useEffect to implement a debounce behavior
    // It waits 700ms after the user stops typing before triggering onQuery
    useEffect(() => {
        const timeOutId = setTimeout(() => {
            onQuery(query);
        }, 700);

        // Cleanup function:
        // Clears the previous timeout if query changes before 700ms
        return () => {
            clearTimeout(timeOutId);
        }
    }, [query, onQuery]);

    // Function executed when the search button is clicked
    const handleSearch = () => {
        onQuery(query);
        // setQuery('');
    }

    // Function executed when a key is pressed inside the input
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    }

    return (
        // Main container for the search input and button
        <div className="search-container">
            {/* Controlled input:
                - value is linked to state
                - onChange updates the state
                - onKeyDown listens for Enter key */}
            <input value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                type="text" placeholder={placeholder} />
            <button onClick={handleSearch} >Buscar</button>
        </div>
    )
}