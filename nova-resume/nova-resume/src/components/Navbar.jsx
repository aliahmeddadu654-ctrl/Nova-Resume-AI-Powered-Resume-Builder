import React from "react";
import { SECTIONS } from "../config/sections";

export default function Navbar({ step, onStep }) {
  return (
    <nav className="navbar">
      <span className="brand">Nova Resume</span>
      {SECTIONS.map((name, i) => (
        <button key={name} aria-current={i === step} onClick={() => onStep(i)}>{name}</button>
      ))}
    </nav>
  );
}
