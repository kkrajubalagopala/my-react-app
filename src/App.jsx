import { useState } from "react";
import Welcome from "./Welcome";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const users = ["Alice", "Bob", "Charlie", "David"];

  function increaseCounter() {
    setCount(count + 1);
  }

  return (
    <>
      <h1>My First React App</h1>

      <Welcome name="Developer" />

      <h2>Counter: {count}</h2>
      <button onClick={increaseCounter}>Increase</button>

      <h2>User List</h2>
      {users.map((user, index) => (
        <p key={index}>{user}</p>
      ))}

      <h2>Enter Your Name</h2>

      <input
        type="text"
        placeholder="Type your name"
        onChange={(e) => setName(e.target.value)}
      />

      <p>Hello {name}</p>
    </>
  );
}

export default App;