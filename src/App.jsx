import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Batsman from './batsman'

function App() {
  function handleClick(){
    alert('I am Click')
  }

  const handleClick3 = () => {
    alert("Ckick 3")
  }

  const handleAdd = (num) => {
    const neNum = num+ 5
    alert(neNum)
  }

  return (
    <>
      
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>

      <button onClick={function handleClick2(){
        alert('clicked')
      }}>Click Me</button>

      <button onClick={handleClick3}>Click Me</button>

      <button onClick={() => {
        alert('Click 4')
      }}>Click Me</button>


      <button onClick={() => handleAdd(10)}>Add 5</button>
      
    </>
  )
}

export default App
