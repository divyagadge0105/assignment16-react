import React from "react";

// 1. Name & Age Component
function UserInfo() {
  const name = "Divya";
  const age = 20;

  return (
    <div>
      <h2>Hello, {name}</h2>
      <p>You are {age} years old</p>
      {age >= 18 ? <p>You are an adult</p> : <p>You are a minor</p>}
    </div>
  );
}

// 2. Array Display Component
function FruitsList() {
  const fruits = ["Apple", "Banana", "Mango", "Orange"];

  return (
    <div>
      <h3>Fruits List</h3>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

// 3. Class Component
class Message extends React.Component {
  render() {
    return <h2>Welcome to React</h2>;
  }
}

// 4. Props Components
function Title(props) {
  return <h2>{props.title}</h2>;
}

function Description(props) {
  return <p>{props.description}</p>;
}

// 5. Conditional Rendering
function LoginStatus() {
  const isLoggedIn = true;

  return <>{isLoggedIn ? <p>Welcome User</p> : <p>Please Login</p>}</>;
}

// Main App Component
function App() {
  return (
    <div>
      <UserInfo />
      <FruitsList />
      <Message />
      <Title title="React Assignment 16" />
      <Description description="Practice Exercise Problems" />
      <LoginStatus />
    </div>
  );
}

export default App;
