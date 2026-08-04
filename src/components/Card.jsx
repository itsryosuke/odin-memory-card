import "../styles/Card.css";

function Card({ data, onClick }) {
  return (
    <div className="game_card" id={data.id} onClick={onClick}>
      <img src={data.image} alt="" />
      <div className="card_name">
        <p>{data.name}</p>
      </div>
    </div>
  );
}

export default Card;
