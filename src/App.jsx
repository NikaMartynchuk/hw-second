import React from "react";
import Greeting from "./components/Greeting.jsx";
import Message from "./components/Message.jsx";
import Button from "./components/Button.jsx";

export default function App() {
  const handleClick = () => {
    console.log("Кнопку натиснули");
  };

  return (
    <div style={{ padding: 20 }}>
      <Greeting name="Іван" />
      <Message text="Довільне повідомлення" />
      <Button onClick={handleClick} />
    </div>
  );
}
