import { useState } from 'react';

export default function ScoreButtons({}) {
  const [scoreOne, setCount] = useState(0);
  const [scoreTwo, setScore] = useState(0);
  const playerOne = () => {
    setCount(scoreOne + 1);
  };
  const playerTwo = () => {
    setScore(scoreTwo + 1);
  };
  const reset = () => {
    setCount(0);
    setScore(0);
  };
  return (
    <>
      <div className="flex justify-evenly p-4">
        <p className="text-blue-500">Score joueur 1 = "{scoreOne}"</p>
        <p className="text-red-500">Score joueur 2 = "{scoreTwo}"</p>
      </div>
      <div className="flex justify-center gap-20">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-2 py-1 rounded"
          onClick={playerOne}
        >
          +1
        </button>
        <button
          className="bg-purple-500 hover:bg-blue-700 text-white font-bold px-2 py-1 rounded"
          onClick={reset}
        >
          Reset score
        </button>
        <button
          className="bg-red-500 hover:bg-blue-700 text-white font-bold px-2 py-1 rounded"
          onClick={playerTwo}
        >
          +1
        </button>
      </div>
    </>
  );
}
