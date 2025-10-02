import React from "react";

export default function Header() {
  return (
    <header style={headerStyle}>
      <h1>Meu App</h1>
    </header>
  );
}

const headerStyle = {
  padding: "16px",
  backgroundColor: "#282c34",
  color: "white",
  textAlign: "center",
};