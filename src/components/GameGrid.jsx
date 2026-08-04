import Card from "./Card";

function GameGrid({ data, onClick }) {
  return (
    <>
      {data.map((pokemon) => (
        <Card data={pokemon} key={pokemon.id} onClick={onClick}></Card>
      ))}
    </>
  );
}

export default GameGrid;
