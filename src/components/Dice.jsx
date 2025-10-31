import React from "react";
import "../assets/styles/Game.css";

// Import all dice images
import dice1 from "../assets/images/Dice1.png";
import dice2 from "../assets/images/Dice2.png";
import dice3 from "../assets/images/Dice3.png";
import dice4 from "../assets/images/Dice4.png";
import dice5 from "../assets/images/Dice5.png";
import dice6 from "../assets/images/Dice6.png";

function Dice({ value }) {
  const diceImages = {
    1: dice1,
    2: dice2,
    3: dice3,
    4: dice4,
    5: dice5,
    6: dice6
  };

  return (
    <div className="dice">
      <img
        src={diceImages[value]}
        alt={`Dice with value ${value}`}
        className="dice-img"
      />
    </div>
  );
}

export default Dice;