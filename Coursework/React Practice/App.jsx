function App() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>React Practice</h1>

      <h2>Student Information</h2>

      <ul>
        <li>Name: Pramisha Shrestha</li>
        <li>University: LUT University</li>
        <li>Course: Software Development Skills</li>
      </ul>

      <button
        onClick={() => alert("React button clicked successfully!")}
      >
        Click Me
      </button>
    </div>
  );
}

export default App;