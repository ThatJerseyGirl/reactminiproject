function AbilitiesList({ abilities }) {
  return (
    <div>
      <h4>Abilities List</h4>

      <ul>
        {abilities.map((ability, index) => (
          <li key={index}>{ability}</li>
        ))}
      </ul>
    </div>
  );
}

export default AbilitiesList;