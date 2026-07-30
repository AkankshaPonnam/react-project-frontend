function Filter({ filter, setFilter }) {
  return (
    <select
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      className="filter"
    >
      <option value="All">All Skills</option>
      <option value="React">React</option>
      <option value="Java">Java</option>
      <option value="Python">Python</option>
      <option value="Node.js">Node.js</option>
      <option value="UI/UX">UI/UX</option>
      <option value="Testing">Testing</option>
    </select>
  );
}

export default Filter;