import { CustomHeader } from './shared/components/CustomHeader'
import { CustomSearch } from './shared/components/CustomSearch'
import { PreviousSearches } from './gifs/components/PreviousSearches'
import { GifList } from './gifs/components/GifList'
import { useGifs } from './gifs/hooks/useGifs'

// Main component of the application
export const GifsApp = () => {

    // Custom hook that manages:
    // - previous search terms
    // - gifs list
    // - search handler function
    // - handler for clicking on a previous search term
    const { previousTerms, gifs, handleSearch, handleTermClicked } = useGifs([], []);

    return (
        <>
            {/* Header component displaying the app title and description */}
            <CustomHeader title='Buscador de Gifs'
                description='Descubre y comparte el Gift perfecto' />

            {/* Search input component.
                When a query is submitted, it calls handleSearch with the search term */}
            <CustomSearch
                placeholder='Buscador de Gifs'
                onQuery={(query: string) => handleSearch(query)}
            />

            {/* Component that displays previous search terms.
                When a label is clicked, it triggers handleTermClicked */}
            <PreviousSearches onLabelClicked={handleTermClicked}
                searches={previousTerms} />

            {/* Component that renders the list of GIFs */}
            <GifList gifs={gifs} />


        </>
    )
}
