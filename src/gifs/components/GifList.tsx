import type { Gif } from "../interfaces/gif.interface"

// Define the Props interface for this component
// It expects an array of Gif objects
interface Props {
    gifs: Gif[]
}
// Functional component that receives the gifs array as a prop
export const GifList = ({ gifs }: Props) => {


    return (
        <div className="gifs-container">
            {
                // Iterate over the gifs array and render a card for each GIF
                gifs.map((gif) => (

                    <div key={gif.id} className='gif-card' >
                        <img src={gif.url} alt={gif.title} />
                        <h3>{gif.title}</h3>
                        <p>
                            {gif.width}x{gif.height} (1.5mb)
                        </p>
                    </div>

                ))
            }
        </div>
    )
}