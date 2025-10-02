import React from "react";

export default function Footer({ disciplina, curso }) {
  return (
    <footer style={footerStyle}>
      <p>Disciplina: {disciplina}</p>
      <p>Curso: {curso}</p>
      <p>Professor: Renato Freire</p>
     
    </footer>
  );
}

const footerStyle = {
  padding: "12px",
  backgroundColor: "#f1f1f1",
  color: "#333",
  textAlign: "center",
  borderTop: "1px solid #ccc",
};