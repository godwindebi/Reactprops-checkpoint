import PlayerCard from "./PlayerCard";
import playerData from "./player";

const PlayerList = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {playerData.map((player) => (
        <PlayerCard {...player} />
      ))}
    </div>
  );
};

export default PlayerList;
