import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Gameboard } from './gameboard'
import { Score } from './Score'
import './App.css'


export const shuffle = (array) => {
  const arr = [...array]; 
  // create a shallow copy so not to mutate original list
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const currentScore = document.getElementById("current-score");




function App() {

  

  const pokemons = [
  { name: "bulbasaur", height: "", type: "", pokedexId: "0001", moves: "" },
  { name: "charizard", height: "", type: "", pokedexId: "1234", moves: ""},
  { name: "squirtle", height: "", type: "", pokedexId: "9999", moves: "" },
  { name: "pikachu", height: "", type: "", pokedexId: "8888", moves: "" },
  { name: "weedle", height: "", type: "", pokedexId: "4321", moves: "" },
  { name: "pidgey", height: "", type: "", pokedexId: "7777", moves: "" },
  { name: "zubat", height: "", type: "", pokedexId: "6666", moves: "" },
  { name: "diglett", height: "", type: "", pokedexId: "5555", moves: "" },
  { name: "jigglypuff", height: "", type: "", pokedexId: "4444", moves: "" },
  { name: "sandshrew", height: "", type: "", pokedexId: "3333", moves: "" },
  { name: "mewtwo", height: "", type: "", pokedexId: "2222", moves: "" },
  { name: "rattata", height: "", type: "", pokedexId: "1111", moves: "" },
];

// clicked array, containing pokedexIds.
//clickedArray is a state. starts off as empty array. 
// when user clicks > if e.target.pokedexID is in the clickedArray then
// setClickedArray('');
//otherwise
// push pokedexId to clickedArray.
//current score is clickedArray.length



  const [pokemonList, setPokemonList] = useState(pokemons);
  const [clickedList,setClickedList] = useState([]);
  const [bestScore, setBestScore] = useState(0);





  // function handleScore(e) { 
  // let current = e.target;
  // console.log(current);

  // }

useEffect(()=>{

  const fetchPokemon = async () => { 
     const names = ['bulbasaur', 'charizard', 'squirtle', 'pikachu', 'weedle', 
                   'pidgey', 'zubat', 'diglett', 'jigglypuff', 'sandshrew', 
                   'mewtwo', 'rattata'];
      const promises = names.map(name => 
      fetch(`https://pokeapi.co/api/v2/pokemon/${name}`).then(res => res.json())
      );
      const results = await Promise.all(promises);

      const trimmed = results.map(pokemon => ({
        name: pokemon.name,
        pokedexId: pokemon.id,
        image: pokemon.sprites.other["official-artwork"].front_default,

      }))

      setPokemonList(trimmed);

      console.log(trimmed);


  }

  fetchPokemon();

},[])

  



 

  function handleScore(entry) { 
    if(clickedList.includes(entry.pokedexId)) { 
      if(clickedList.length > bestScore) { 
        setBestScore(clickedList.length);
      }
      setClickedList([])
    } else { 
      setClickedList(prev => [...prev, entry.pokedexId]);
      console.log(clickedList.length);

    }
  }


  
 



  const handleClick = (entry) => {
    handleScore(entry);
    setPokemonList(shuffle(pokemonList));
    
    // also need to update card to clicked. 

  }




  
  return ( 
    <>
    <header>
     <h1>Pokemon card memory game</h1>
     <h2>Gain points by clicking on each pokemon no more than once. Total of 12 points to be scored. </h2>
     <div id="scoreboard">
      <Score 
       clickedList={clickedList}
       bestScore={bestScore}>

       </Score>
     </div>
    </header>
    <Gameboard 
    pokemonList={pokemonList}
   handleClick={handleClick}
    > 

    </Gameboard>
    </>
      
    

  )
}

export default App
