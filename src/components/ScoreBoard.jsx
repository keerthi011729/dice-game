import React from "react";

function ScoreBoard({ userScore, computerScore }) {
  return (
    <div className="scoreboard">
      <div className="score">
        <h3>User</h3>
        <p>{userScore}</p>
      </div>
      <div className="score">
        <h3>Computer</h3>
        <p>{computerScore}</p>
      </div>
    </div>
  );
}

export default ScoreBoard;
