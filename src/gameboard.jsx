import { useState } from "react";


// react re-renders or props or state change

export function Gameboard({handleClick,pokemonList}) {

    return( 

        <div className="card-holder">
            {pokemonList.map((entry,index) => (
                <button onClick={() => handleClick(entry)} key={entry.pokedexId}>
                    <div className="card" >
                     <img src={entry.image} alt={entry.name} />
                     <div>{entry.name}</div>
                    </div> 

                </button>
               
                    
               
                
            ))}
        </div>
    )

}

//now i remember there is something about  react displaying details from the state it took a snapshot of, rather than the most current one. Im trying to display a currentscore using state. For now im just 