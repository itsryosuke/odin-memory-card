import Card from "./Card";

function GameGrid({ data, onClick, isFlipped }) {
  return (
    <>
      {data.map((pokemon, index) => (
        <Card
          data={pokemon}
          key={index}
          onClick={onClick}
          isFlipped={isFlipped}
        ></Card>
      ))}
    </>
  );
}

export default GameGrid;
