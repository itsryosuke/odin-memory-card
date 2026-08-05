import { useEffect, useState } from "react";
import GameGrid from "./GameGrid";
import LoadingMessage from "./LoadingMessage";
import WinScreen from "./WinScreen";
import LossScreen from "./LossScreen";
import "../styles/App.css";

function App() {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState("loading");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameStatus, setGameStatus] = useState("ongoing");
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    fetchPokemon();
  }, []);

  async function fetchPokemon() {
    const results = await Promise.allSettled(getPromises(18));
    const fulfilled = results.filter((object) => object.status === "fulfilled");

    const final =
      fulfilled.length < 18 ? await fetchRest(fulfilled) : fulfilled;

    if (final.length < 18) {
      setStatus("error");
    } else {
      setStatus("success");
      setData(processData(final));
    }

    function getRandomNumbers(count, used = []) {
      let numbers = new Set([...used]);
      while (numbers.size < count + used.length) {
        numbers.add(Math.floor(Math.random() * 1025) + 1);
      }
      let usedSet = new Set([...used]);
      return Array.from(numbers).filter((number) => !usedSet.has(number));
    }

    function getPromises(count, used) {
      let promises = [];
      getRandomNumbers(count, used).forEach((number) => {
        promises.push(
          fetch(`https://pokeapi.co/api/v2/pokemon/${number}/`).then(
            (results) => {
              if (!results.ok) throw new Error("Failed to fetch!");
              return results.json();
            },
          ),
        );
      });
      return promises;
    }

    async function fetchRest(fulfilledArray, attemptCounter = 0) {
      attemptCounter++;
      const stillNeeded = 18 - fulfilledArray.length;
      const usedIDs = fulfilledArray.map((object) => {
        return object.value.id;
      });

      const newlyFulfilled = (
        await Promise.allSettled(getPromises(stillNeeded, usedIDs))
      ).filter((object) => object.status === "fulfilled");

      const combined = [...fulfilledArray, ...newlyFulfilled];

      if (combined.length === 18 || attemptCounter === 3) {
        return combined;
      }
      return fetchRest(combined, attemptCounter);
    }

    function processData(data) {
      return data.map((pokemon) => ({
        id: `${pokemon.value.id}`,
        name:
          pokemon.value.name.charAt(0).toUpperCase() +
          pokemon.value.name.slice(1).toLowerCase(),
        image: pokemon.value.sprites.other["official-artwork"].front_default,
        fed: false,
      }));
    }
  }

  function feedPokemon(id) {
    const updatedData = data.map((pokemon) => {
      if (pokemon.id === id) return { ...pokemon, fed: true };
      else return pokemon;
    });
    return updatedData;
  }

  function handleClick(e) {
    const pokemon = data.find((object) => object.id === e.currentTarget.id);
    if (!pokemon.fed) {
      const updatedData = feedPokemon(pokemon.id);
      setScore(score + 1);
      const won = updatedData.every((pokemon) => pokemon.fed);
      if (won) {
        setData(updatedData);
        setHighScore(score + 1);
        setGameStatus("win");
      } else {
        setIsFlipped(true);
        setTimeout(() => {
          setData(shuffleCards(updatedData));
          setIsFlipped(false);
        }, 900);
      }
    } else {
      if (score > highScore) {
        setHighScore(score);
      }
      setGameStatus("loss");
    }
  }

  function shuffleCards(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function restartGame() {
    setStatus("loading");
    setGameStatus("ongoing");
    setScore(0);
    fetchPokemon();
  }

  return (
    <>
      <div className="container">
        {gameStatus === "win" && <WinScreen restartGame={restartGame} />}
        {gameStatus === "loss" && <LossScreen restartGame={restartGame} />}
        <header>
          <div className="app_name">
            <h1>Pokémon Memory Game</h1>
          </div>
        </header>
        <main>
          <div className="game_area">
            <div className="header_group">
              <div className="instructions">
                <p>
                  &#9642; Click a pokémon to feed it and gain 1 point{" "}
                  <span className="kaomoji">(๑ᵔ⤙ᵔ๑)</span>
                </p>
                <p>
                  &#9642; You only have enough berries to feed every one of them
                  once <span className="kaomoji">(╥﹏╥)</span>
                </p>
                <p>
                  &#9642; Feed the same pokémon twice and you lose{" "}
                  <span className="kaomoji">( x_x )</span>
                </p>
              </div>
              <div className="score_board">
                <div>
                  <p className="score_title">Score</p>
                  <p className="score_number">{score}</p>
                </div>
                <div>
                  <p className="score_title">High Score</p>
                  <p className="score_number">{highScore}</p>
                </div>
              </div>
            </div>
            <div className="cards_grid">
              {status === "loading" && <LoadingMessage />}
              {status === "error" && (
                <p className="error_message">
                  Couldn't load pokémon, please try again later <br />
                  (╥﹏╥)
                </p>
              )}
              {status === "success" && (
                <GameGrid
                  data={data}
                  onClick={handleClick}
                  isFlipped={isFlipped}
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
