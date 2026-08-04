import "../styles/EndScreen.css";

function WinScreen({ restartGame }) {
  return (
    <div className="overlay">
      <div className="end_screen">
        <p>
          You fed every pokémon{" "}
          <span className="kaomoji">
            ({">"}⩊{"<"})
          </span>
        </p>
        <p>You WIN!</p>
        <button className="restart_button" onClick={restartGame}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default WinScreen;
