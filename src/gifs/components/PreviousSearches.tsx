import type { FC } from "react"


// Define the Props interface for this component
// - searches: array of previous search terms
// - onLabelClicked: function triggered when a term is clicked
interface Props {
    searches: string[];
    onLabelClicked: (term: string) => void;
}

// Functional component using React's FC (FunctionComponent) type
export const PreviousSearches: FC<Props> = ({ searches, onLabelClicked }) => {
    return (
        <div className='previous-searches'>
            <h2>Búsquedas previas</h2>
            <ul className="previous-searches-list">
                {
                    // Iterate over the searches array and render each term as a list item
                    searches.map((search) => (
                        <li
                            onClick={() => onLabelClicked(search)}
                            key={search}>{search}</li>
                    ))
                }

            </ul>
        </div>
    )
}