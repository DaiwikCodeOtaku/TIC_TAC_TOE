import React, {useState} from 'react'



function Square({ value, onSquareClick }) {

  return (
    <button className='square' onClick={onSquareClick}>{value}</button>
  )
}
const App = () => {
  const [xisNext, setxisNext] = useState(true)
  const [array, setarray] = useState(Array(9).fill(null))

  function handleClick (value) {
    const newArray = [...array]

    if (array[value] == null) {
    if (xisNext) {
    setxisNext(false)
    newArray[value] = "X"
    }
    else {
      setxisNext(true)
      newArray[value] = "O"
    }
  }

    setarray(newArray)
  }
  return (
    <div className='board'>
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
    </div>
  )
}

export default App