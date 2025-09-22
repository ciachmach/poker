import React, { useState, useEffect } from "react";
import "./styles.css";


const deck = [
  "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"
];

const getCardValue = (card) => {
  if (["J", "Q", "K"].includes(card)) return 10;
  if (card === "A") return 11;
  return parseInt(card);
};

const calculateScore = (hand) => {
  let score = 0;
  let aces = 0;

  hand.forEach(card => {
    let value = getCardValue(card);
    if (card === "A") aces += 1;
    score += value;
  });

  
  while (score > 21 && aces > 0) {
    score -= 10;
    aces -= 1;
  }

  return score;
};

function App() {
  const [playerHand, setPlayerHand] = useState([]);
  const [dealerHand, setDealerHand] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");

  const drawCard = () => {
    const card = deck[Math.floor(Math.random() * deck.length)];
    return card;
  };

  const startGame = () => {
    const player = [drawCard(), drawCard()];
    const dealer = [drawCard(), drawCard()];
    setPlayerHand(player);
    setDealerHand(dealer);
    setGameOver(false);
    setMessage("");
  };

  const handleHit = () => {
    if (gameOver) return;

    const newHand = [...playerHand, drawCard()];
    setPlayerHand(newHand);

    const score = calculateScore(newHand);
    if (score > 21) {
      setMessage("Przegrałeś! Masz więcej niż 21.");
      setGameOver(true);
    }
  };

  const handleStand = () => {
    if (gameOver) return;

    let newDealerHand = [...dealerHand];
    while (calculateScore(newDealerHand) < 17) {
      newDealerHand.push(drawCard());
    }

    const playerScore = calculateScore(playerHand);
    const dealerScore = calculateScore(newDealerHand);

    let result = "";
    if (dealerScore > 21 || playerScore > dealerScore) {
      result = "Wygrałeś!";
    } else if (dealerScore === playerScore) {
      result = "Remis!";
    } else {
      result = "Przegrałeś!";
    }

    setDealerHand(newDealerHand);
    setMessage(result);
    setGameOver(true);
  };

  useEffect(() => {
    startGame();
  }, []);

  return (
    <div className="App">
      <h1>🃏 Blackjack</h1>

      <div className="board">
        <div>
          <h2>Gracz</h2>
          <p>Karty: {playerHand.join(", ")}</p>
          <p>Punkty: {calculateScore(playerHand)}</p>
        </div>

        <div>
          <h2>Krupier</h2>
          <p>Karty: {dealerHand.join(", ")}</p>
          <p>Punkty: {calculateScore(dealerHand)}</p>
        </div>
      </div>

      <div className="controls">
        {!gameOver && (
          <>
            <button onClick={handleHit}>Dobierz kartę</button>
            <button onClick={handleStand}>Pas</button>
          </>
        )}
        <button onClick={startGame}>Nowa gra</button>
      </div>

      {message && <h3>{message}</h3>}
    </div>
  );
}

export default App;
