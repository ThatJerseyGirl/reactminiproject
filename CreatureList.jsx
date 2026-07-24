import CreatureCard from "./CreatureCard.jsx";

function CreatureList({ creatures }) {
  return (
    <div className="creature-list">
      {creatures.map((creature) => (
        <CreatureCard key={creature.id} creature={creature} />
      ))}
    </div>
  );
}

export default CreatureList;