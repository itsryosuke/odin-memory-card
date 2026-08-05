import "../styles/Card.css";

function Card({ data, onClick, isFlipped }) {
  return (
    <div className="card_wrapper">
      <div className={`card_flipper ${isFlipped ? "flipped" : ""}`}>
        <div className="card_face" id={data.id} onClick={onClick}>
          <img src={data.image} alt="" />
          <div className="card_name">
            <p>{data.name}</p>
          </div>
        </div>
        <div className="card_back"></div>
      </div>
    </div>
  );
}

export default Card;
