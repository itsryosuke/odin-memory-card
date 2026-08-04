import "../styles/EndScreen.css";

function LossScreen({ restartGame }) {
  return (
    <div className="overlay">
      <div className="end_screen">
        <p>You fed a pokémon twice</p>
        <p>
          Someone is getting no berries{" "}
          <span className="kaomoji">(｡•́︿•̀｡)</span>
        </p>
        <p>You LOSE!</p>
        <button className="restart_button" onClick={restartGame}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default LossScreen;
