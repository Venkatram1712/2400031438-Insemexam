import React from "react";
import Card from "./Card";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Card>
        <h2>Profile</h2>
        <p>This is the user profile section.</p>
      </Card>

      <Card>
        <button>Click Me</button>
      </Card>

      <Card>
        <img
          src="https://via.placeholder.com/150"
          alt="Example"
          style={{ borderRadius: "8px" }}
        />
      </Card>
    </div>
  );
}

export default App;
