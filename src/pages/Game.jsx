import React, { useState } from "react";
import Dice from "../components/Dice";
import ScoreBoard from "../components/ScoreBoard";
import Button from "../components/Button";
import "../assets/styles/Game.css";

function Game() {
  const [userDice, setUserDice] = useState(1);
  const [computerDice, setComputerDice] = useState(1);
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [roundResult, setRoundResult] = useState("");

  const rollDices = () => {
  const newUserDice = Math.floor(Math.random() * 6) + 1;
  const newCompDice = Math.floor(Math.random() * 6) + 1;
  setUserDice(newUserDice);
  setComputerDice(newCompDice);

    if (newUserDice > newCompDice) {
      setUserScore(prev => prev + 1);
      setRoundResult("You Win This Round 🎉");
    } else if (newUserDice < newCompDice) {
      setComputerScore(prev => prev + 1);
      setRoundResult("Computer Wins This Round 🤖");
    } else {
      setRoundResult("It's a Draw 😐");
    }
  };

  const resetGame = () => {
    setUserScore(0);
    setComputerScore(0);
    setRoundResult("");
    setUserDice(1);
    setComputerDice(1);
  };

  return (
    <div className="game-container">
      <h1 className="title">🎲 Dice Game: You vs Computer</h1>
      <ScoreBoard userScore={userScore} computerScore={computerScore} />
      <div className="dice-section">
        <div className="player-area">
          <h2>You</h2>
          <Dice value={userDice} />
        </div>
        <div className="player-area">
          <h2>Computer</h2>
          <Dice value={computerDice} />
        </div>
      </div>

      <p className="result">{roundResult}</p>

      <div className="buttons">
        <Button text="Roll Dice" onClick={rollDices} />
        <Button text="Reset Game" onClick={resetGame} />
      </div>
    </div>
  );
}

export default Game;
