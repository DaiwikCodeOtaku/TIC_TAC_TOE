import React, {useState} from 'react'



function Square({ value, onSquareClick }) {

  return (
    <button className='square' onClick={onSquareClick}>{value}</button>
  )
}
const App = () => {
  const [xisNext, setxisNext] = useState(true)
  const [array, setarray] = useState(Array(9).fill(null))
  const [winner, setWinner] = useState(null);

  function handleClick (value) {
    if (winner) {
      console.log(`${winner} wins the game!`)
      return;
    }
    const newArray = [...array]

    

    if (array[value] == null) { 
    if (xisNext) {
    newArray[value] = "X"
    }
    else {
      newArray[value] = "O"
    }


    setarray(newArray)

    const gameWinner = calculateWinner(newArray)
    

    if (gameWinner) {
      setWinner(gameWinner)
    }
    else {
      setxisNext(!xisNext)
    }
  }

  }


  function calculateWinner(board) {
  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for (let i = 0; i < winningPatterns.length; i++) {
    const [a, b, c] = winningPatterns[i];

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
}
  return (
    <div className='board'>
      <h1> Tic Tac Toe :-)</h1>
      <div className='row'>
        <Square value={array[0]} onSquareClick={() => {
          handleClick(0)
        }}></Square>
        <Square value={array[1]} onSquareClick={() => {
          handleClick(1)
        }}></Square>
        <Square value={array[2]} onSquareClick={() => {
          handleClick(2)
        }}></Square>
      </div>

      <div className='row'>
        <Square value={array[3]} onSquareClick={() => {
          handleClick(3)
        }}></Square>
        <Square value={array[4]} onSquareClick={() => {
          handleClick(4)
        }}></Square>
        <Square value={array[5]} onSquareClick={() => {
          handleClick(5)
        }}></Square>
      </div>

      <div className='row'>
        <Square value={array[6]} onSquareClick={() => {
          handleClick(6)
        }}></Square>
        <Square value={array[7]} onSquareClick={() => {
          handleClick(7) 
        }}></Square>
        <Square value={array[8]} onSquareClick={() => {
          handleClick(8)
        }}></Square>
      </div>

      <h2>{winner ? `${winner} wins!` : `Next: ${xisNext ? "X" : "O"}`}</h2>
    </div>
  )
}

export default App