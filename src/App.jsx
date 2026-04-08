import { useState } from "react";

export default function App() {
  const [user, setUser] = useState("");
  const [computer, setComputer] = useState("");
  const [result, setResult] = useState("");
  const [rounds, setRounds] = useState(0);
  const [score, setScore] = useState({ user: 0, comp: 0 });
  const [history, setHistory] = useState([]);

  const choices = ["rock", "paper", "scissors"];

  function play(choice) {
    let compChoice = choices[Math.floor(Math.random() * 3)];

    setUser(choice);
    setComputer(compChoice);
    setRounds(rounds + 1);

    let res = "";

    if (choice === compChoice) {
      res = "Draw";
    } else if (
      (choice === "rock" && compChoice === "scissors") ||
      (choice === "paper" && compChoice === "rock") ||
      (choice === "scissors" && compChoice === "paper")
    ) {
      res = "You Win";
      setScore({ ...score, user: score.user + 1 });
    } else {
      res = "Computer Wins";
      setScore({ ...score, comp: score.comp + 1 });
    }

    setResult(res);

    // store history
    setHistory([
      ...history,
      choice + " vs " + compChoice + " → " + res
    ]);
  }

  function resetGame() {
    setUser("");
    setComputer("");
    setResult("");
    setRounds(0);
    setScore({ user: 0, comp: 0 });
    setHistory([]);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Rock Paper Scissors</h1>

      <button onClick={() => play("rock")}>Rock</button>
      <button onClick={() => play("paper")}>Paper</button>
      <button onClick={() => play("scissors")}>Scissors</button>

      <h3>Round: {rounds}</h3>
      <p>You: {user}</p>
      <p>Computer: {computer}</p>
      <h2>{result}</h2>

      <h3>Score</h3>
      <p>You: {score.user}</p>
      <p>Computer: {score.comp}</p>

      <h3>
        {score.user > score.comp
          ? "You are winning"
          : score.user < score.comp
          ? "Computer is winning"
          : "Tie"}
      </h3>

      <button onClick={resetGame}>Reset</button>

      <h3>History</h3>
      {history.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}